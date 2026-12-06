exports.text = (value, max) => typeof value === 'string' &&
    value.trim().length > 0 && Array.from(value.trim()).length <= max;

exports.id = value => typeof value === 'string' && /^[1-9]\d*$/.test(value) &&
    Number.isSafeInteger(Number(value)) && Number(value) <= 2147483647;
