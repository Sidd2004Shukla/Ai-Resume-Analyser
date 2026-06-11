import pdfplumber
import pytesseract
from PIL import Image
import io

def extract_text_from_pdf(file_content):
    text = ""
    with pdfplumber.open(io.BytesIO(file_content)) as pdf:
        for page in pdf.pages:
            page_text = page.extract_text()
            if page_text:
                text += page_text
    return text

def extract_text_from_image(file_content):
    image = Image.open(io.BytesIO(file_content))
    text = pytesseract.image_to_string(image)
    return text
