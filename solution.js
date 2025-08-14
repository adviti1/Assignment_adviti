function solution(D) {
    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const result = { Mon: 0, Tue: 0, Wed: 0, Thu: 0, Fri: 0, Sat: 0, Sun: 0 };

    for (let dateStr in D) {
        const date = new Date(dateStr);
        const dayName = days[date.getDay()];
        result[dayName] += D[dateStr];
    }
    const chronologicalDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    
    let i = 0;
    while (i < chronologicalDays.length) {
        if (result[chronologicalDays[i]] === 0) {
            let start = i;
            let end = i;
            
            while (end < chronologicalDays.length && result[chronologicalDays[end]] === 0) {
                end++;
            }
            
            let prevIndex = (start - 1 + 7) % 7;
            while (result[chronologicalDays[prevIndex]] === 0) {
                prevIndex = (prevIndex - 1 + 7) % 7;
            }
            
            let nextIndex = end % 7;
            while (result[chronologicalDays[nextIndex]] === 0) {
                nextIndex = (nextIndex + 1) % 7;
            }
            
            const prevValue = result[chronologicalDays[prevIndex]];
            const nextValue = result[chronologicalDays[nextIndex]];
            const missingCount = end - start;
            
            for (let j = 0; j < missingCount; j++) {
                const dayIndex = (start + j) % 7;
                const interpolatedValue = prevValue + (nextValue - prevValue) * (j + 1) / (missingCount + 1);
                result[chronologicalDays[dayIndex]] = Math.floor(interpolatedValue);
            }
            
            i = end;
        } else {
            i++;
        }
    }

    return result;
}

module.exports = solution;
