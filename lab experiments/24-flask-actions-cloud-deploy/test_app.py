from app import app

def test_health():
    r=app.test_client().get("/")
    assert r.status_code==200 and r.get_json()["status"]=="running"
def test_add():
    assert app.test_client().get("/add/2/3").get_json()["result"]==5
