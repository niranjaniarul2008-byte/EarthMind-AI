from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from database import connection

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class LoginUser(BaseModel):
    email: str
    password: str

@app.post("/login")
def login_user(user: LoginUser):
    return {
        "message": "Login successful!",
        "email": user.email
    }

class EnvironmentData(BaseModel):
    user_id: int
    location: str
    energy_usage: float
    water_usage: float
    waste_generated: float
    temperature: float

@app.get("/")
def home():
    return {
        "message": "EarthMind Backend is Working"
    }

# -------------------- SAVE DATA --------------------

@app.post("/environment-data")
def add_environment_data(data: EnvironmentData):

    if data.energy_usage <= 100:
        energy_status = "Good"
        energy_score = 100
    elif data.energy_usage <= 200:
        energy_status = "Moderate"
        energy_score = 70
    else:
        energy_status = "High"
        energy_score = 40

    if data.water_usage <= 100:
        water_status = "Good"
        water_score = 100
    elif data.water_usage <= 200:
        water_status = "Moderate"
        water_score = 70
    else:
        water_status = "High"
        water_score = 40

    if data.waste_generated <= 5:
        waste_status = "Good"
        waste_score = 100
    elif data.waste_generated <= 10:
        waste_status = "Moderate"
        waste_score = 70
    else:
        waste_status = "High"
        waste_score = 40

    sustainability_score = (
        energy_score + water_score + waste_score
    ) / 3

    if sustainability_score >= 80:
        recommendation = "Excellent environmental performance!"
    elif sustainability_score >= 60:
        recommendation = "Reduce energy and waste for improvement."
    else:
        recommendation = "High environmental impact. Immediate improvement is recommended."

    cursor = connection.cursor()

    query = """
    INSERT INTO environmental_data (
        user_id,
        location,
        energy_usage,
        water_usage,
        waste_generated,
        temperature,
        energy_status,
        water_status,
        waste_status,
        sustainability_score,
        recommendation
    )
    VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
    """

    values = (
        data.user_id,
        data.location,
        data.energy_usage,
        data.water_usage,
        data.waste_generated,
        data.temperature,
        energy_status,
        water_status,
        waste_status,
        sustainability_score,
        recommendation
    )

    cursor.execute(query, values)
    connection.commit()
    cursor.close()

    return {
        "message": "Environmental data saved successfully!",
        "data": {
            "location": data.location,
            "energy_usage": data.energy_usage,
            "water_usage": data.water_usage,
            "waste_generated": data.waste_generated,
            "temperature": data.temperature
        },
        "analysis": {
            "energy_status": energy_status,
            "water_status": water_status,
            "waste_status": waste_status,
            "sustainability_score": sustainability_score,
            "recommendation": recommendation
        }
    }

# -------------------- UPDATE DATA --------------------

@app.put("/environment-data/{data_id}")
def update_environment_data(data_id: int, data: EnvironmentData):

    cursor = connection.cursor()

    query = """
    UPDATE environmental_data
    SET
        location=%s,
        energy_usage=%s,
        water_usage=%s,
        waste_generated=%s,
        temperature=%s
    WHERE id=%s
    """

    values = (
        data.location,
        data.energy_usage,
        data.water_usage,
        data.waste_generated,
        data.temperature,
        data_id
    )

    cursor.execute(query, values)
    connection.commit()

    print("Rows updated:", cursor.rowcount)

    cursor.close()

    return {
        "message": "Environmental data updated successfully!"
    }

# -------------------- GET DATA --------------------

@app.get("/environment-data")
def get_environment_data():

    cursor = connection.cursor(dictionary=True)

    query = """
    SELECT * FROM environmental_data
    ORDER BY created_at DESC
    """

    cursor.execute(query)

    data = cursor.fetchall()

    cursor.close()

    return {
        "data": data
    }

# -------------------- DELETE DATA --------------------

@app.delete("/environment-data/{data_id}")
def delete_environment_data(data_id: int):

    cursor = connection.cursor()

    query = """
    DELETE FROM environmental_data
    WHERE id = %s
    """

    cursor.execute(query, (data_id,))

    connection.commit()

    cursor.close()

    return {
        "message": "Environmental data deleted successfully!"
    }