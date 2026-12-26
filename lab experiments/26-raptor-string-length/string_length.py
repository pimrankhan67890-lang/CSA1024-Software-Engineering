def character_count(value: str) -> int:
    """Count Unicode code points in the input string."""
    return len(value)

if __name__ == "__main__":
    value = input("Enter a String: ")
    print(f"Total Number of Characters = {character_count(value)}")
