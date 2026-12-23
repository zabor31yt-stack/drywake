# The frame library for the game server: the same page with its script rewritten for old iPhones
import re,subprocess,os,shutil,json
W='/home/claude/fo/dep/drywake-server/web/frames/';shutil.rmtree(W,ignore_errors=True);os.makedirs(W+'art')
s=open('/home/claude/lib/index.html').read().replace('</script><script>','\n');i=s.index('<script>')+8;j=s.rindex('</script>')
js="if(typeof DecompressionStream==='undefined')window.DecompressionStream=function(){throw Error('этот iPhone не умеет распаковывать архивы, открой страницу на компьютере')};\n"+s[i:j]
out=subprocess.run(['/tmp/es/node_modules/.bin/esbuild','--target=safari11','--supported:destructuring=true','--loader=js','--format=iife','--charset=utf8'],input=js,capture_output=True,text=True)
assert out.returncode==0,out.stderr
h=s[:i]+out.stdout.replace('</script','<\\/script')+s[j:]
open(W+'index.html','w').write(h)
for f in os.listdir('/home/claude/lib/art'):shutil.copy('/home/claude/lib/art/'+f,W+'art/'+f)
print(len(h)//1024,'KB page', re.findall(r'\?\?=|\?\.\w',out.stdout)[:5])
