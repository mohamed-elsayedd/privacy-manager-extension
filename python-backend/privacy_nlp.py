def analyze_policy(text):

    text = text.lower()
    score = 100
    issues = []

    positive_words = 0

    if "email" in text:
        issues.append("Collects Email Data")
        score -= 10

    if "location" in text:
        issues.append("Tracks User Location")
        score -= 15

    if "third party" in text or "third parties" in text:
        issues.append("Shares Data with Third Parties")
        score -= 20

    if "advertising" in text or "ads" in text:
        issues.append("Uses Data for Advertising")
        score -= 15

    if "retain" in text or "storage period" in text:
        issues.append("Retains User Data")
        score -= 10

    if "delete your data" in text or "request deletion" in text:
        positive_words += 1
        score += 5

    if "user consent" in text:
        positive_words += 1
        score += 5

    if "gdpr" in text:
        positive_words += 1
        score += 5

    if score > 100:
        score = 100

    if score >= 85:
        grade = "A"
    elif score >= 70:
        grade = "B"
    elif score >= 55:
        grade = "C"
    elif score >= 40:
        grade = "D"
    else:
        grade = "F"

    return {
        "grade": grade,
        "issues": issues
    }