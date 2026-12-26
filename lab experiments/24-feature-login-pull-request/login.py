from hmac import compare_digest
from collections.abc import Mapping

def login(username: str, password: str, users: Mapping[str, str]) -> bool:
    """Return whether the supplied demo credential matches.

    For a real application, use a password-hashing library and stored hashes.
    Never keep plaintext credentials in a repository.
    """
    expected = users.get(username)
    return expected is not None and compare_digest(password, expected)

if __name__ == "__main__":
    demo_users = {"student": "demo-only"}
    print("Login successful" if login("student", "demo-only", demo_users) else "Invalid username or password")
