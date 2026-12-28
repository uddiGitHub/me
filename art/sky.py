import numpy as np
from PIL import Image, ImageDraw,ImageFilter
np.random.seed(9)
w,h=2400,1440
y,x=np.mgrid[:h,:w].astype('f')/np.array([h,w],dtype='f')[:,None,None]
def noise(size):
    return np.array(Image.fromarray(np.random.randn(size,size*2).astype('f')).resize((w,h),Image.Resampling.BICUBIC))
cloud=sum(noise(5*2**i)*.66**i for i in range(9))
d=y-.757-.41*(x-.91)**2
light=np.exp(-((x-.721)/.29)**2)
air=np.exp(-abs(d)*9)*light
def color(c,t):
    return np.array(c,dtype='f')*t[:,:,None]
rgb=np.zeros((h,w,3),'f')+[6,5,13]
rgb+=color([35,21,82],np.exp(-((x-.76)**2*8+(y-.52)**2*5))*(1+.12*cloud))
rgb+=color([104,51,175],air*(1+.17*cloud))
stars=Image.new('RGB',(w,h))
draw=ImageDraw.Draw(stars)
for i in range(2450):
    u,v=np.random.randint(w),np.random.randint(h)
    l=np.random.rand()**3
    r=.32+1.24*l**5
    draw.ellipse((u-r,v-r,u+r,v+r),fill=tuple(int(c*(.14+.74*l)) for c in (210,191,255)))
rgb+=np.asarray(stars.filter(ImageFilter.GaussianBlur(.53)))
# Project fractal clouds onto the receding surface
tex=cloud[np.minimum(h-1,(np.sqrt(d.clip(0))*2300).astype(int)),(x*(w-1)).astype(int)]
surface=np.exp(-abs(d)*26)*(.13+.87*light)*np.maximum(.02,.58+.25*tex+.15*noise(680))
rgb[d>0]=[5,4,11]
rgb+=color([95,55,173],surface*(d>0))
rgb+=color([127,94,212],(.08+.92*light)*(np.exp(-abs(d)*80)+np.exp(-abs(d)*550)))
rgb+=color([255,212,255],np.exp(-abs(d)*1550)*(.12+light))
rgb+=np.random.randn(h,w,1)*1.45
Image.fromarray(rgb.clip(0,255).astype('uint8')).save('public/sky.webp',quality=93)
