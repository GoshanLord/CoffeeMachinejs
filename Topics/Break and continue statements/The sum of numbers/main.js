let i = 0
let summary = 0

function sum(numbers) {
    for (i in numbers) {
        if (numbers[i] === 0) {
            break
        }
        summary += numbers[i];
    }
    return summary;
}