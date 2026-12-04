"""
Utility functions for the AI service.
"""


def truncate_text(text, max_length=500):
    """Truncate text to a maximum length with ellipsis."""
    if len(text) <= max_length:
        return text
    return text[:max_length - 3] + "..."


def clean_medical_text(text):
    """Clean and normalize medical text for processing."""
    import re
    # Remove extra whitespace
    text = re.sub(r'\s+', ' ', text).strip()
    # Remove special characters except periods, commas, hyphens
    text = re.sub(r'[^\w\s.,\-()]', '', text)
    return text


def format_explanation(term, definition, level='basic'):
    """Format a medical term explanation based on simplification level."""
    if level == 'basic':
        return f"**{term}**: {definition}"
    elif level == 'intermediate':
        return f"{term} — {definition}"
    else:
        return f"{term}: {definition}"
