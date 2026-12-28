// Le 200 coppie di parole del gioco originale.
const WORDS = `amore:love,cuore:heart,sole:sun,luna:moon,stella:star,cielo:sky,mare:sea,notte:night,giorno:day,sogno:dream
vita:life,tempo:time,mondo:world,strada:road,casa:home,occhi:eyes,bacio:kiss,mano:hand,fuoco:fire,pioggia:rain
vento:wind,neve:snow,estate:summer,inverno:winter,primavera:spring,autunno:autumn,fiore:flower,rosa:rose,albero:tree,fiume:river
montagna:mountain,isola:island,spiaggia:beach,onda:wave,sabbia:sand,nuvola:cloud,arcobaleno:rainbow,tuono:thunder,tempesta:storm,luce:light
buio:darkness,ombra:shadow,alba:dawn,tramonto:sunset,mattina:morning,sera:evening,domani:tomorrow,ieri:yesterday,oggi:today,sempre:forever
mai:never,ancora:again,insieme:together,solo:alone,libertà:freedom,pace:peace,guerra:war,speranza:hope,paura:fear,gioia:joy
dolore:pain,lacrime:tears,sorriso:smile,felicità:happiness,anima:soul,angelo:angel,diavolo:devil,paradiso:heaven,inferno:hell,Dio:God
re:king,regina:queen,principessa:princess,uomo:man,donna:woman,ragazzo:boy,ragazza:girl,bambino:child,mamma:mother,papà:father
fratello:brother,sorella:sister,amico:friend,nemico:enemy,nome:name,voce:voice,canzone:song,musica:music,ballo:dance,festa:party
ritmo:rhythm,silenzio:silence,parola:word,lettera:letter,telefono:phone,radio:radio,treno:train,macchina:car,aereo:plane,barca:boat
città:city,porta:door,finestra:window,letto:bed,stanza:room,muro:wall,ponte:bridge,scala:stairs,giardino:garden,chiave:key
oro:gold,argento:silver,diamante:diamond,soldi:money,anello:ring,corona:crown,specchio:mirror,orologio:clock,foto:picture,libro:book
vino:wine,caffè:coffee,zucchero:sugar,miele:honey,sale:salt,acqua:water,pane:bread,fragola:strawberry,limone:lemon,ciliegia:cherry
rosso:red,blu:blue,nero:black,bianco:white,giallo:yellow,verde:green,viso:face,capelli:hair,labbra:lips,pelle:skin
sangue:blood,testa:head,piedi:feet,braccia:arms,corpo:body,respiro:breath,febbre:fever,follia:madness,magia:magic,miracolo:miracle
destino:destiny,fortuna:luck,promessa:promise,segreto:secret,bugia:lie,verità:truth,storia:story,ricordo:memory,addio:goodbye,ciao:hello
perdono:forgiveness,orgoglio:pride,gelosia:jealousy,passione:passion,desiderio:desire,bellezza:beauty,giovinezza:youth,eroe:hero,soldato:soldier,straniero:stranger
leone:lion,tigre:tiger,lupo:wolf,gatto:cat,cane:dog,cavallo:horse,uccello:bird,farfalla:butterfly,aquila:eagle,serpente:snake
volare:to fly,cantare:to sing,ballare:to dance,piangere:to cry,ridere:to laugh,dormire:to sleep,correre:to run,aspettare:to wait,credere:to believe,vivere:to live
morire:to die,sognare:to dream,baciare:to kiss,tornare:to return,partire:to leave,restare:to stay,cadere:to fall,gridare:to shout,toccare:to touch,pensare:to think`.split(/[,\n]/).map(w=>w.split(':'));
