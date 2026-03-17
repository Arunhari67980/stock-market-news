/**
 * News simplification utility - converts complex news to simple English
 */

export const simplifyNews = (title, description) => {
  if (!description) {
    return title;
  }

  try {
    // Remove technical jargon and complex terms, extract key info
    let simplified = description.substring(0, 200); // Keep it short
    
    // Replace complex terms with simple ones
    const replacements = {
      'volatility': 'ups and downs',
      'bearish sentiment': 'negative mood',
      'bullish outlook': 'positive mood',
      'correction': 'temporary drop',
      'rally': 'big rise',
      'plunge': 'big fall',
      'analysts': 'experts',
      'fiscal year': 'year',
      'fiscal deficit': 'spending problem',
      'liquidity': 'cash available',
      'derivative': 'future contract',
      'portfolio': 'investments',
      'asset allocation': 'investment spread'
    };

    Object.keys(replacements).forEach(term => {
      const regex = new RegExp(term, 'gi');
      simplified = simplified.replace(regex, replacements[term]);
    });

    // Remove extra whitespace
    simplified = simplified.replace(/\s+/g, ' ').trim();
    
    // Add period if not present
    if (!simplified.endsWith('.') && !simplified.endsWith('!') && !simplified.endsWith('?')) {
      simplified += '.';
    }

    return simplified;
  } catch (error) {
    console.error('Error simplifying news:', error);
    return description.substring(0, 200) + '...';
  }
};
