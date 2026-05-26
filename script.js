function analyzeData() {

    let area = parseFloat(document.getElementById("area").value);
    let fertilizer = parseFloat(document.getElementById("fertilizer").value);
    let cropYield = parseFloat(document.getElementById("yield").value);

    if (isNaN(area) || isNaN(fertilizer) || isNaN(cropYield)) {
        alert("Please enter all values correctly!");
        return;
    }

    // Fertilizer usage per acre
    let usage = fertilizer / area;

    // Efficiency calculation
    let efficiency = cropYield / fertilizer;

    let suggestion = "";

    if (efficiency > 0.08) {
        suggestion = "Excellent fertilizer efficiency.";
    } 
    else if (efficiency > 0.05) {
        suggestion = "Moderate efficiency. Improve soil management.";
    } 
    else {
        suggestion = "Low efficiency. Reduce fertilizer wastage.";
    }

    document.getElementById("usageResult").innerHTML =
        "Fertilizer Usage: " + usage.toFixed(2) + " kg/acre";

    document.getElementById("efficiencyResult").innerHTML =
        "Efficiency: " + efficiency.toFixed(3) + " tons/kg";

    document.getElementById("suggestionResult").innerHTML =
        "Suggestion: " + suggestion;
}