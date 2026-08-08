import spacy
from spacy.tokens import Doc

# Load spaCy English model
# Install:
# python -m spacy download en_core_web_sm

try:
    nlp = spacy.load("en_core_web_sm")
except OSError:
    raise RuntimeError(
        "spaCy model 'en_core_web_sm' is not installed.\n"
        "Run:\n"
        "python -m spacy download en_core_web_sm"
    )

def tokenize_text(text: str) -> Doc:

    """
    Convert text into a spaCy Doc object.

    Args:
        text (str): Input text.

    Returns:
        Doc: spaCy document.
    """

    if not text:
        raise ValueError("Input text cannot be empty.")

    return nlp(text)