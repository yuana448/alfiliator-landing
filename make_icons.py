import zlib, struct

BG=(5,8,7); FG=(0,255,136)

def new(w,h):
    px=bytearray(w*h*3)
    for i in range(w*h): px[i*3:i*3+3]=bytes(BG)
    return px

def dot(px,w,h,x,y,c):
    if 0<=x<w and 0<=y<h: px[(y*w+x)*3:(y*w+x)*3+3]=bytes(c)

def line(px,w,h,x0,y0,x1,y1,th,c):
    n=int(max(abs(x1-x0),abs(y1-y0)))+1
    r=int(th)//2
    for i in range(n+1):
        t=i/n
        cx=int(x0+(x1-x0)*t); cy=int(y0+(y1-y0)*t)
        for dy in range(-r,r+1):
            for dx in range(-r,r+1):
                if dx*dx+dy*dy<=r*r: dot(px,w,h,cx+dx,cy+dy,c)

def frame(px,w,h,m,th):
    line(px,w,h,m,m,w-m,m,th,FG)
    line(px,w,h,m,h-m,w-m,h-m,th,FG)
    line(px,w,h,m,m,m,h-m,th,FG)
    line(px,w,h,w-m,m,w-m,h-m,th,FG)

def mark(px,w,h,scale=1.0):
    cx=w/2; th=w*0.075*scale
    top=h*(0.5-0.30*scale); bot=h*(0.5+0.28*scale)
    lx=cx-w*0.24*scale; rx=cx+w*0.24*scale
    line(px,w,h,cx,top,lx,bot,th,FG)
    line(px,w,h,cx,top,rx,bot,th,FG)
    my=top+(bot-top)*0.62
    line(px,w,h,cx-w*0.11*scale,my,cx+w*0.11*scale,my,th*0.8,FG)

def save(path,size,pad,scale):
    px=new(size,size)
    frame(px,size,size,int(size*0.055),max(3,int(size*0.016)))
    mark(px,size,size,scale)
    raw=b"".join(b"\x00"+bytes(px[y*size*3:(y+1)*size*3]) for y in range(size))
    def ch(t,d):
        return struct.pack(">I",len(d))+t+d+struct.pack(">I",zlib.crc32(t+d)&0xffffffff)
    out=(b"\x89PNG\r\n\x1a\n"
         +ch(b"IHDR",struct.pack(">IIBBBBB",size,size,8,2,0,0,0))
         +ch(b"IDAT",zlib.compress(raw,9))+ch(b"IEND",b""))
    open(path,"wb").write(out)
    print(path,size,"byte:",len(out))

save("static/icon-192.png",192,0,1.0)
save("static/icon-512.png",512,0,1.0)
save("static/icon-maskable-512.png",512,0,0.72)
