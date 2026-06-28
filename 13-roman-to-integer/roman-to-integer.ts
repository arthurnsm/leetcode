function romanToInt(s: string): number {
    let sum = 0

    const numbers: Record<string, number> = {
    'I': 1, 'V': 5, 'X': 10, 'L': 50, 'C': 100, 'D': 500, 'M': 1000
}
    for (let i = 0; i < s.length; i++){
        const currentValue = numbers[s[i]]
        const nextValue = numbers[s[i+1]]

        if (nextValue && currentValue < nextValue){
            sum -= currentValue

        } else{
            sum += currentValue
        }

    }
    return sum
}