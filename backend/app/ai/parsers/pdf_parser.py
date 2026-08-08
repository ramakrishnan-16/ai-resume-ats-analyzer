import fitz

def extract_pdf_text(file_path: str) -> str:

    """
    Extract text from a PDF resume.

    Args:
        file_path (str): Path to the PDF file.

    Returns:
        str: Extracted text.
    """

    text = []

    try:
        document = fitz.open(file_path)

        for page in document:
            page_text = page.get_text("text")

            if page_text:
                text.append(page_text)

        document.close()

    except Exception as error:
        raise Exception(f"Failed to parse PDF: {error}")

    return "\n".join(text).strip()