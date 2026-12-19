function classifyComplaint(description) {

  const text = String(description || "").toLowerCase().trim();

  let category = "Other";
  let priority = "Low";
  let department = "General";

  if (!text) {
    return { category, priority, department };
  }

  // Helper function
  const hasAny = (keywords) =>
    keywords.some(keyword => text.includes(keyword));

  // 1. Electrical Complaints
  if (hasAny([
    "fan", "light", "electricity", "charging",
    "charging point", "switch", "smoke", "fire",
    "power failure", "ac not working", "ac",
    "electrical", "short circuit", "socket",
    "electric shock"
  ])) {
    category = "Electrical";
    department = "Electrical";
  }

  // 2. Housekeeping Complaints
  else if (hasAny([
    "dirty", "clean", "cleaning", "toilet",
    "washroom", "bathroom", "garbage",
    "dustbin", "water leakage", "drinking water",
    "no water", "dirty coach", "bad smell",
    "unhygienic", "pest", "cockroach"
  ])) {
    category = "Housekeeping";
    department = "Housekeeping";
  }

  // 3. Security Complaints
  else if (hasAny([
    "theft", "robbery", "threat", "harassment",
    "fight", "suspicious", "pickpocket",
    "stolen", "violence", "abuse",
    "unsafe", "security", "misbehaviour"
  ])) {
    category = "Security";
    department = "Security";
  }

  // 4. Priority Detection

  // Critical Priority
  if (hasAny([
    "fire", "accident", "emergency",
    "electric shock", "attack", "serious injury",
    "medical emergency", "unconscious",
    "life threatening", "assault",
    "major injury", "smoke in coach",
    "short circuit", "violent"
  ])) {
    priority = "Critical";
  }

  // High Priority
  else if (hasAny([
    "urgent", "danger", "not working",
    "broken", "no water", "no electricity",
    "overcrowded", "unsafe", "harassment",
    "theft", "robbery", "washroom blocked",
    "fan not working", "ac not working",
    "food poisoning", "serious problem"
  ])) {
    priority = "High";
  }

  // Medium Priority
  else if (hasAny([
    "problem", "issue", "complaint",
    "delay", "damaged", "missing",
    "not available", "uncomfortable",
    "dirty", "poor service", "not clean"
  ])) {
    priority = "Medium";
  }

  return {
    category,
    priority,
    department
  };
}

module.exports = classifyComplaint;