"""
MedSync AI NLP Processor
Handles medical terminology extraction, simplification, and annotation.
"""


class MedicalNLPProcessor:
    """
    Processes medical text to extract terminology,
    provide definitions, and simplify complex language.
    """

    # Common medical terms mapping (expandable)
    TERM_DATABASE = {
        "hypertension": "High blood pressure — when the force of blood against artery walls is consistently too high.",
        "tachycardia": "A heart rate that's too fast, generally above 100 beats per minute at rest.",
        "dyspnea": "Difficulty breathing or shortness of breath.",
        "edema": "Swelling caused by excess fluid trapped in body tissues.",
        "anemia": "A condition where you lack enough healthy red blood cells to carry oxygen.",
        "arrhythmia": "An irregular heartbeat — the heart may beat too quickly, too slowly, or irregularly.",
        "bradycardia": "A slower than normal heart rate, typically below 60 beats per minute.",
        "carcinoma": "A type of cancer that starts in cells that make up the skin or tissue lining organs.",
        "cholesterol": "A waxy substance found in your blood, needed by the body but harmful in excess.",
        "diabetes mellitus": "A group of diseases that affect how the body uses blood sugar (glucose).",
        "hemorrhage": "An escape of blood from a ruptured blood vessel, especially heavy bleeding.",
        "inflammation": "The body's response to injury or infection — causes redness, swelling, heat, and pain.",
        "malignant": "Describes a condition that is severe and progressively worsening, often refers to cancer.",
        "benign": "Not harmful; a benign tumor does not spread to other parts of the body.",
        "prognosis": "The likely course and outcome of a disease or ailment.",
    }

    def __init__(self):
        self.processed_count = 0

    def extract_terms(self, text):
        """Extract known medical terms from text."""
        text_lower = text.lower()
        found = {}
        for term, definition in self.TERM_DATABASE.items():
            if term in text_lower:
                found[term] = definition
        self.processed_count += 1
        return found

    def simplify_text(self, text):
        """Replace medical terms with simpler explanations inline."""
        result = text
        for term, definition in self.TERM_DATABASE.items():
            if term.lower() in result.lower():
                result = result.replace(term, f"{term} ({definition})")
        return result

    def get_definition(self, term):
        """Get definition for a specific medical term."""
        return self.TERM_DATABASE.get(term.lower(), f"Definition for '{term}' not found in database.")


if __name__ == "__main__":
    processor = MedicalNLPProcessor()
    sample = "The patient presents with hypertension and tachycardia. Edema noted in lower extremities."
    print("=== MedSync AI NLP Processor ===")
    print(f"\nInput: {sample}")
    print(f"\nExtracted Terms: {processor.extract_terms(sample)}")
    print(f"\nSimplified: {processor.simplify_text(sample)}")
