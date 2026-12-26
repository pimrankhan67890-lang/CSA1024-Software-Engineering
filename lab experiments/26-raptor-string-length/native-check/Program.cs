using System.Reflection;
using System.Runtime.Serialization;
using System.Collections.ObjectModel;
using System.Runtime.CompilerServices;
using RAPTOR_Avalonia_MVVM;
using RAPTOR_Avalonia_MVVM.ViewModels;
using raptor;

// Use RAPTOR's own file contract and parser without starting the desktop UI.
Component.warned_about_error = true;
// The runtime stores variables in the desktop view model. Supply its variable
// collection without opening a window or starting the desktop application.
var viewModel = (MainWindowViewModel)RuntimeHelpers.GetUninitializedObject(typeof(MainWindowViewModel));
viewModel.theVariables = new ObservableCollection<Variable>();
MainWindowViewModel.theMainWindowViewModel = viewModel;

string Run(Component start, string input)
{
    viewModel.theVariables.Clear();
    var outputs = new List<string>();
    var steps = 0;
    void Walk(Component? node)
    {
        while (node is not null)
        {
            if (++steps > 100000) throw new InvalidDataException("Flowchart exceeded step limit");
            var lexer = new Lexer(node.text_str);
            switch (node)
            {
                case Loop loop:
                    while (true)
                    {
                        if (++steps > 100000) throw new InvalidDataException("Loop exceeded step limit");
                        Walk(loop.before_Child);
                        if (((parse_tree.Boolean_Parseable)loop.parse_tree!).Execute(lexer)) break;
                        Walk(loop.after_Child);
                    }
                    break;
                case IF_Control selection:
                    var yes = ((parse_tree.Boolean_Parseable)selection.parse_tree!).Execute(lexer);
                    Walk(yes ? selection.left_Child : selection.right_Child);
                    break;
                case Parallelogram io when io.is_input:
                    ((parse_tree.Input)io.parse_tree!).Execute(lexer, numbers.Numbers.make_string_value(input));
                    break;
                case Parallelogram io:
                    var value = ((parse_tree.Output)io.parse_tree!).Execute(lexer);
                    outputs.Add(value.Kind == numbers.Value_Kind.String_Kind ? value.S : value.V.ToString());
                    break;
                case Rectangle assignment:
                    ((parse_tree.Assignment)assignment.parse_tree!).Execute(lexer);
                    break;
                case Oval:
                    break;
                default:
                    throw new InvalidDataException($"Unexpected symbol {node.GetType().Name}");
            }
            node = node.Successor;
        }
    }
    Walk(start);
    return string.Join("\n", outputs);
}

string Smallest(string input)
{
    var best = input;
    foreach (var a in input.Distinct())
    foreach (var b in input.Distinct())
    {
        var candidate = new string(input.Select(c => c == a ? b : c == b ? a : c).ToArray());
        if (string.CompareOrdinal(candidate, best) < 0) best = candidate;
    }
    return best;
}

var contract = typeof(Component).Assembly.GetType(
    "RAPTOR_Avalonia_MVVM.ViewModels.MainWindowViewModel+Raptor_File", true)!;
var serializer = new DataContractSerializer(contract);
var failed = false;
foreach (var path in args)
{
    using var stream = File.OpenRead(path);
    var file = serializer.ReadObject(stream)!;
    var charts = (Subchart[]?)contract.GetField("subcharts")!.GetValue(file);
    if (charts is null || charts.Length != 1)
        throw new InvalidDataException("Expected one main subchart");
    var count = 0;
    var seen = new HashSet<Component>();
    void Visit(Component? node)
    {
        while (node is not null)
        {
            if (!seen.Add(node)) throw new InvalidDataException("Repeated component");
            count++;
            if (node is not Oval && node.parse_tree is null)
            {
                Console.Error.WriteLine($"Unparsed {node.GetType().Name}: {node.text_str}");
                failed = true;
            }
            if (node is Loop loop)
            {
                Visit(loop.before_Child);
                Visit(loop.after_Child);
            }
            if (node is IF_Control selection)
            {
                Visit(selection.left_Child);
                Visit(selection.right_Child);
            }
            node = node.Successor;
        }
    }
    Visit(charts[0].Start);
    Console.WriteLine($"{Path.GetFileName(path)}: loaded {count} RAPTOR symbols");
    var lengthChart = Path.GetFileName(path) == "string-length.rap";
    foreach (var input in lengthChart
        ? new[] { "SoftwareEngineering", "", "hello world" }
        : new[] { "ccad", "abc", "bba", "z", "dcba", "" })
    {
        var expected = lengthChart
            ? $"Total Number of Characters = {input.Length}"
            : $"Modified string = {Smallest(input)}";
        var actual = Run(charts[0].Start, input);
        if (actual != expected)
            throw new InvalidDataException($"Input '{input}': expected '{expected}', got '{actual}'");
    }
    Console.WriteLine($"{Path.GetFileName(path)}: sample executions passed");
}
return failed ? 1 : 0;
