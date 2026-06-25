from pptx import Presentation
from typing import Dict

class PPTParser:
    def extract_text(self, file_path: str) -> Dict[str, any]:
        prs = Presentation(file_path)
        
        all_text = []
        for slide in prs.slides:
            slide_text = []
            for shape in slide.shapes:
                if hasattr(shape, "text"):
                    if shape.text.strip():
                        slide_text.append(shape.text.strip())
            if slide_text:
                all_text.append(" ".join(slide_text))
        
        content = "\n\n".join(all_text)
        preview = content[:500] + "..." if len(content) > 500 else content
        
        return {
            "slide_count": len(prs.slides),
            "content": content,
            "preview": preview
        }
