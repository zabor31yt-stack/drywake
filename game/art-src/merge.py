import numpy as np,sys,os
for n in sys.argv[1:]:
    a=np.fromfile(f'{n}.raw',np.uint8).reshape(792,79,144,4);b=np.fromfile(f'{n}_run.raw',np.uint8).reshape(792,79,144,4);a[:,20:30]=b[:,20:30];a.tofile(f'{n}.raw');os.remove(f'{n}_run.raw')
