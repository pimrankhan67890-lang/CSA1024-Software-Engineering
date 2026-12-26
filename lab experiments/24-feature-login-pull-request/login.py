from collections.abc import Mapping
from hmac import compare_digest


def login(username: str, password: str, users: Mapping[str, str]) -> bool:
    """Return whether the supplied demo credential matches.

    Production applications should store salted password hashes and use an
    established authentication library. Never commit real credentials.
    """
    expected = users.get(username)
    return expected is not None and compare_digest(password, expected)


def login_result(username: str, password: str, users: Mapping[str, str]) -> str:
    """Return a clear message for a successful or failed login attempt."""
    if login(username, password, users):
        return "Login successful"
    return "Invalid username or password"


if __name__ == "__main__":
    demo_users = {"student": "demo-only"}
    print(login_result("student", "demo-only", demo_users))
    print(login_result("student", "wrong-demo", demo_users))
