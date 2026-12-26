using System.Reflection;
using System.Runtime.Serialization;
using raptor;

// Use RAPTOR's own file contract and parser without starting the desktop UI.
Component.warned_about_error = true;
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
}
return failed ? 1 : 0;
