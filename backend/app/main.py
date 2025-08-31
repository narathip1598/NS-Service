from fastapi import FastAPI

app = FastAPI()

@app.get("/")
def read_root():
    return {"Hello": "Test2"}

@app.get("/items/{item_id}/{q}")
def read_item(item_id: int, q: int):
    return {"item_id": item_id, "q": q}