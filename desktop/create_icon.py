from pathlib import Path
import struct
n=32
pixels=bytearray()
for y in range(n-1,-1,-1):
    for x in range(n):
        moon=(x-15)**2+(y-15)**2<=13**2 and (x-21)**2+(y-10)**2>12**2
        pixels.extend((0,223,255,255) if moon else (20,17,17,255))
mask=bytes(n*4)
dib=struct.pack("<IiiHHIIiiII",40,n,n*2,1,32,0,len(pixels),0,0,0,0)+pixels+mask
path=Path(__file__).parent/"src-tauri/icons/icon.ico"
path.parent.mkdir(parents=True,exist_ok=True)
path.write_bytes(struct.pack("<HHHBBBBHHII",0,1,1,n,n,0,0,1,32,len(dib),22)+dib)
