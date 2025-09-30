// Description:
//   convert temperatures when they've been said randomly in chat

export const temperatureConvert = {
  regex: /(^|\s)-?\d+\.?\d*\s*(degrees?\s?|o|°|\*|⁰)?\s*(F(ahrenheit|areignheight)?|C(elsius)?|K(elvin)?)[,.;\?‘’”'"]?($|\s)/i,
  /*
  Regex explanation:
  (^|\s)        - Start at string start or whitespace
  -?\d+\.?\d*   - Number with optional decimal
  \s*           - Optional whitespace
  (degrees?|o|°|\*|⁰)? - Optional degree words or symbols
  \s*           - Optional whitespace
  (F(ahrenheit|areignheight)?|C(elsius)?|K(elvin)?) - Match F, C, or K + optional extensions
  [,.;\?‘’”'"]? - Optional punctuation
  ($|\s)        - End of string or whitespace
  */

  tag_bot: false,
  execute: function(message) {
    if (message.author.bot) {
      // don't reply to bots and start an infinite loop
      return;
    }
    const content = message.content;
    const matches = [...content.matchAll(/-?\d+\.?\d*\s*(?:degrees?\s?|o|°|\*|⁰)?\s*(F(ahrenheit|areignheight)?|C(elsius)?|K(elvin)?)/gi)];

    // No valid matches, do nothing
    if (matches.length === 0) return;

    let responses = [];

    matches.forEach(tempMatch => {
      // Only take the first letter for theType
      let tempText = tempMatch[0];

      // Skip if there's a space followed by "of"
      if (/\s+of\b$/i.test(tempText)) {
        return; // Skip this match
      }

      let theNumber = parseFloat(tempText.match(/-?\d+\.?\d*/)[0]);
      let theTypeMatch = tempText.match(/F(ahrenheit|areignheight)?|C(elsius)?|K(elvin)?/i)[0];
      let theType = theTypeMatch.charAt(0).toUpperCase();

      if (theType === 'F') {
        const celsius = convertFahrenheitToCelsius(theNumber);
        responses.push(`${theNumber}°F is ${celsius}°C`);
      } else if (theType === 'C') {
        const fahrenheit = convertCelsiusToFahrenheit(theNumber);
        responses.push(`${theNumber}°C is ${fahrenheit}°F`);
      } else if (theType === 'K') {
        // because every smartass who sees this script run tries kelvin
        const { celsius, fahrenheit } = convertKelvinToCelsiusAndFahrenheit(theNumber);
        responses.push(`${theNumber}${theTypeMatch.toLowerCase() === "kelvin" ? ' Kelvin' : 'K'} is ${fahrenheit}°F or ${celsius}°C`);
      }
    });

    if (responses.length > 0) {
      // Send all responses in one message
      message.reply(responses.join("\n"));
    }
  }
}

function convertFahrenheitToCelsius(fahrenheit) {
  let celsius = (fahrenheit - 32) * 5/9;
  return roundToTwoDecimals(celsius);
}

function convertCelsiusToFahrenheit(celsius) {
  let fahrenheit = (celsius * 9/5) + 32;
  return roundToTwoDecimals(fahrenheit);
}

function convertKelvinToCelsiusAndFahrenheit(kelvin) {
  let celsius = kelvin - 273.15;
  let fahrenheit = (kelvin - 273.15) * 9/5 + 32;
  return {
    celsius: roundToTwoDecimals(celsius),
    fahrenheit: roundToTwoDecimals(fahrenheit)
  };
}

function roundToTwoDecimals(number) {
  return Math.round((number + Number.EPSILON) * 100) / 100;
}
