from itertools import combinations
import string

def swap_all(value: str, first: str, second: str) -> str:
    """Swap every occurrence of two letters simultaneously."""
    table = str.maketrans({first: second, second: first})
    return value.translate(table)

def lexicographically_smallest_after_one_swap(value: str) -> tuple[str, tuple[str, str] | None]:
    """Return the smallest string after at most one global letter swap."""
    if any(ch not in string.ascii_lowercase for ch in value):
        raise ValueError("input must contain lowercase English letters only")
    best, best_pair = value, None
    for first, second in combinations(sorted(set(value)), 2):
        candidate = swap_all(value, first, second)
        if candidate < best:
            best, best_pair = candidate, (first, second)
    return best, best_pair

if __name__ == "__main__":
    result, pair = lexicographically_smallest_after_one_swap("ccad")
    print(f"Modified string = {result}; swap = {pair}")
