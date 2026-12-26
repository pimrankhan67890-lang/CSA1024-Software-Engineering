from app import app

def test_health():
    response = app.test_client().get("/")
    assert response.status_code == 200
    assert response.get_json()["status"] == "running"

def test_add():
    assert app.test_client().get("/add/2/3").get_json()["result"] == 5
