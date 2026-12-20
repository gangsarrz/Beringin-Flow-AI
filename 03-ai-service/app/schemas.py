from pydantic import BaseModel, Field
from typing import Optional, List

class ParseRequest(BaseModel):
    sanitized_text: str = Field(..., min_length=1, description="Teks pesanan WA tanpa nama/nomor HP")

class AddonItem(BaseModel):
    name: str
    qty: int

class ExtractedOrder(BaseModel):
    sate_qty: Optional[int] = Field(default=0, description="Total tusuk sate ayam")
    lontong_qty: Optional[int] = Field(default=0, description="Total buah lontong")
    addons: List[AddonItem] = Field(default_factory=list, description="Tambahan minum/snack")
    pickup_time: Optional[str] = Field(default=None, description="Format HH:MM jika disebutkan")
    notes: Optional[str] = Field(default=None, description="Catatan bumbu/sambal/bungkus")

class ParseResponse(BaseModel):
    intent: str
    should_extract: bool
    extracted_data: Optional[ExtractedOrder] = None
    missing_fields: List[str] = Field(default_factory=list)
    warning_message: Optional[str] = None