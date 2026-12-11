// Input is the single case file in /input: the first line holds the count T, followed by T lines of uppercase letters.
// Every line is run-length encoded — each run becomes its length plus its letter — and the results are written to /output/<id>.out.
f=require('fs'),i=f.readdirSync('/input')[0],s=(f.readFileSync('/input/'+i)+'').split('\n'),t=+s[0],f.writeFileSync('/output/'+i.slice(0,-2)+'out',s.slice(1,t+1).join('\n').replace(/(.)\1*/g,m=>m.length+m[0])+'\n')
