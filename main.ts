// Reads the lone case file from /input: line 1 is the count T, then T lines of capital letters.
// Each line is run-length encoded (every run becomes its length followed by its letter) and the results go to /output/<id>.out.
f=require('fs'),i=f.readdirSync('/input')[0],s=(f.readFileSync('/input/'+i)+'').split('\n'),t=+s[0],f.writeFileSync('/output/'+i.slice(0,-2)+'out',s.slice(1,t+1).join('\n').replace(/(.)\1*/g,m=>m.length+m[0])+'\n')
