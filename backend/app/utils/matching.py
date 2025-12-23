from typing import List, Dict, Any

def calculate_match_percentage(
    user_preferences: Dict[str, Any],
    flatmate_profile: Dict[str, Any]
) -> float:
    """
    Calculate match percentage between user preferences and flatmate profile.
    Returns a score between 0 and 100.
    """
    total_score = 0.0
    
    # 1. Location Match (25%)
    if user_preferences.get('city') and flatmate_profile.get('city'):
        if user_preferences['city'].lower() == flatmate_profile['city'].lower():
            total_score += 15
            # Bonus for same area
            if user_preferences.get('area') and flatmate_profile.get('area'):
                if user_preferences['area'].lower() == flatmate_profile['area'].lower():
                    total_score += 10
    
    # 2. Budget Match (20%)
    if user_preferences.get('budget') and flatmate_profile.get('budget'):
        user_budget = user_preferences['budget']
        flatmate_budget = flatmate_profile['budget']
        budget_diff_percent = abs(user_budget - flatmate_budget) / user_budget * 100
        
        if budget_diff_percent <= 10:
            total_score += 20
        elif budget_diff_percent <= 20:
            total_score += 15
        elif budget_diff_percent <= 30:
            total_score += 10
    
    # 3. Lifestyle Match (25%)
    # Food preference (8%)
    if user_preferences.get('food_preference') and flatmate_profile.get('food_preference'):
        user_food = user_preferences['food_preference'].lower()
        flatmate_food = flatmate_profile['food_preference'].lower()
        
        if user_food == flatmate_food or user_food == 'both' or flatmate_food == 'both':
            total_score += 8
    
    # Smoking preference (8%)
    if 'smoking' in user_preferences and 'smoking' in flatmate_profile:
        if user_preferences['smoking'] == flatmate_profile['smoking']:
            total_score += 8
    
    # Pet preference (9%)
    if 'pets' in user_preferences and 'pets' in flatmate_profile:
        if user_preferences['pets'] == flatmate_profile['pets']:
            total_score += 9
    
    # 4. Demographics (15%)
    # Gender preference (10%)
    if user_preferences.get('gender') and flatmate_profile.get('gender'):
        user_gender = user_preferences['gender'].lower()
        flatmate_gender = flatmate_profile['gender'].lower()
        
        if user_gender == 'any' or flatmate_gender == 'any' or user_gender == flatmate_gender:
            total_score += 10
    
    # Profession match (5%)
    if user_preferences.get('profession') and flatmate_profile.get('profession'):
        if user_preferences['profession'].lower() == flatmate_profile['profession'].lower():
            total_score += 5
    
    # 5. Personality/Tags (15%)
    if user_preferences.get('lifestyle_tags') and flatmate_profile.get('lifestyle_tags'):
        user_tags = set(tag.lower() for tag in user_preferences['lifestyle_tags'])
        flatmate_tags = set(tag.lower() for tag in flatmate_profile['lifestyle_tags'])
        
        matching_tags = user_tags.intersection(flatmate_tags)
        tag_score = min(len(matching_tags) * 3, 15)  # 3% per tag, max 15%
        total_score += tag_score
    
    return round(total_score, 1)


def get_match_level(match_percentage: float) -> str:
    """Get match level description based on percentage."""
    if match_percentage >= 90:
        return "excellent"
    elif match_percentage >= 75:
        return "good"
    elif match_percentage >= 60:
        return "fair"
    else:
        return "low"
