def analyze_environment(energy_usage, water_usage, waste_generated):

    # Energy Analysis
    if energy_usage <= 100:
        energy_status = "Good"
        energy_score = 100
    elif energy_usage <= 200:
        energy_status = "Moderate"
        energy_score = 70
    else:
        energy_status = "High"
        energy_score = 40

    # Water Analysis
    if water_usage <= 100:
        water_status = "Good"
        water_score = 100
    elif water_usage <= 200:
        water_status = "Moderate"
        water_score = 70
    else:
        water_status = "High"
        water_score = 40

    # Waste Analysis
    if waste_generated <= 5:
        waste_status = "Good"
        waste_score = 100
    elif waste_generated <= 10:
        waste_status = "Moderate"
        waste_score = 70
    else:
        waste_status = "High"
        waste_score = 40

    # Sustainability Score
    sustainability_score = (
        energy_score + water_score + waste_score
    ) / 3

    # Recommendation
    if sustainability_score >= 80:
        recommendation = "Excellent environmental performance!"
    elif sustainability_score >= 60:
        recommendation = "Reduce energy and waste for improvement."
    else:
        recommendation = "High environmental impact. Immediate improvement is recommended."

    return {
        "sustainability_score": sustainability_score,
        "energy_status": energy_status,
        "water_status": water_status,
        "waste_status": waste_status,
        "recommendation": recommendation
    }