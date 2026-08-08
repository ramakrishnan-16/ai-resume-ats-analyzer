from docx import Document

def extract_docx_text(file_path: str) -> str:
    """
    Extract text from a DOCX resume.

    Args:
        file_path (str): Path to the DOCX file.

    Returns:
        str: Extracted text.
    """

    text = []

    try:
        document = Document(file_path)

        for paragraph in document.paragraphs:
            paragraph_text = paragraph.text.strip()

            if paragraph_text:
                text.append(paragraph_text)

        # Extract text from tables (many resumes use tables)
        for table in document.tables:
            for row in table.rows:
                row_text = []

                for cell in row.cells:
                    value = cell.text.strip()

                    if value:
                        row_text.append(value)

                if row_text:
                    text.append(" | ".join(row_text))

    except Exception as error:
        raise Exception(f"Failed to parse DOCX: {error}")

    return "\n".join(text).strip()