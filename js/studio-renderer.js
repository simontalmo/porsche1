// Masks follow the source photographs in their original pixel coordinates.
// Only the selected material changes; scenery, glass, lights and tyres stay intact.
export const photoMasks = {
 '911': {size:[1440,960], base:0.23,
 body:'M248 685 L254 585 Q275 548 292 535 L321 475 Q346 451 517 442 Q602 350 707 334 Q890 316 989 337 Q1055 352 1144 440 Q1201 456 1214 478 L1233 524 L1243 624 L1217 673 L1153 694 L956 720 L815 736 Q464 745 248 685Z',
 holes:['M528 438 Q619 350 709 347 Q853 330 951 348 L928 440Z','M975 354 Q1045 367 1114 428 Q1099 439 952 444Z','M681 531 Q680 499 720 471 Q762 446 786 462 Q822 490 783 526 Q733 558 695 544Z','M293 526 Q303 486 337 469 Q371 452 361 482 Q345 527 320 539Z','M326 594 L476 602 L477 643 L323 633Z','M260 599 L295 608 L293 674 L257 676Z','M308 640 L562 647 L575 709 L310 704Z','M569 626 Q620 594 697 610 L722 713 L580 711Z','M843 685 C819 520 872 472 921 526 C981 595 970 731 918 757 C875 772 849 732 843 685Z','M1160 641 C1150 540 1178 476 1209 499 C1254 526 1254 650 1212 689 C1188 701 1164 683 1160 641Z'], wheels:[[896,638,64,108],[1206,587,28,81]],
 seats:'M720 428 Q721 394 739 385 L756 387 L757 434Z M827 435 Q824 405 847 404 L874 432Z'},
 '718': {size:[1536,1024],base:0.55,
 body:'M237 736 L235 649 Q239 611 276 571 L309 503 Q343 471 549 451 Q645 337 744 332 Q908 312 1011 338 Q1082 351 1194 444 Q1274 445 1294 479 Q1326 513 1320 586 L1307 680 L1227 728 L978 760 L800 782 L333 755Z',
 holes:['M568 451 Q650 360 746 348 Q899 330 990 357 L948 464Z','M1020 366 Q1104 382 1162 443 L1001 460Z','M286 558 Q301 510 337 489 Q372 468 363 501 Q352 551 320 566Z','M640 573 Q676 535 729 508 Q787 478 813 499 Q837 531 785 565 Q727 591 640 582Z','M243 626 Q270 622 312 636 L313 710 Q284 727 242 703Z','M333 633 L498 640 L503 686 L329 684Z','M322 683 L520 685 L545 733 L317 729Z','M555 671 L710 662 L748 731 L578 736Z','M1156 635 Q1168 534 1207 519 Q1214 584 1177 638Z','M819 741 C804 620 848 525 902 544 C988 570 987 731 945 784 C889 828 839 789 819 741Z','M1223 680 C1203 583 1235 505 1275 511 C1328 531 1334 677 1287 725 C1255 748 1233 720 1223 680Z'],wheels:[[896,680,54,109],[1272,621,31,89]],
 seats:'M788 448 Q803 412 817 386 L850 384 Q872 395 882 442 L906 457Z'},
 'taycan': {size:[1536,1024],base:0.48,
 body:'M284 777 L288 712 L300 666 Q306 619 342 593 Q422 566 548 564 Q632 472 724 463 Q892 444 991 460 Q1064 470 1147 541 Q1210 551 1239 582 Q1263 624 1257 681 L1226 741 L1142 771 L867 800 L707 816 L377 803Z',
 holes:['M557 559 Q638 482 729 477 Q842 460 900 479 L851 564Z','M929 483 Q1016 477 1117 538 Q1138 550 1118 555 L882 562Z','M309 656 L331 614 L343 614 L329 654Z','M552 655 Q577 616 642 614 L677 616 L685 636 L674 656Z','M338 697 L464 700 L463 735 L337 731Z','M295 733 L403 741 L432 792 L290 782Z','M452 741 L571 744 L600 785 L449 787Z','M709 768 C702 667 734 612 778 623 C850 639 861 771 820 815 C770 850 727 819 709 768Z','M1147 734 C1134 650 1170 605 1204 617 C1252 645 1247 738 1212 773 C1177 797 1155 770 1147 734Z'],wheels:[[782,726,50,89],[1199,703,30,66]],seats:'M740 551 Q744 521 759 512 L782 516 L787 554Z M811 550 Q817 527 835 530 L844 553Z'},
 'panamera':{size:[2000,1334],base:0.22,
 body:'M312 833 L329 714 Q340 675 385 619 L427 572 L501 550 Q612 445 746 431 Q1029 410 1153 430 Q1315 398 1440 487 L1524 559 L1624 614 Q1704 621 1709 678 L1709 799 L1647 877 L1300 986 L1165 1045 L561 980 L352 939Z',
 holes:['M516 550 Q640 454 770 450 Q1006 433 1095 472 L982 567Z','M1142 529 Q1214 455 1304 457 L1365 599 L1204 587Z','M1336 470 Q1431 481 1502 562 L1502 597 L1398 600Z','M372 622 L770 644 L1053 655 L1096 673 Q1075 708 1018 703 L777 677 L755 660 L373 641Z','M507 745 L633 754 L623 828 L500 817Z','M1170 966 C1158 821 1204 716 1255 723 C1337 754 1330 961 1252 1021 C1211 1045 1182 1025 1170 966Z','M1637 827 C1615 741 1631 663 1667 662 C1715 672 1721 792 1685 853 C1666 875 1645 856 1637 827Z','M752 887 L887 900 L913 913 L759 904Z'],wheels:[[1243,878,48,129],[1670,767,25,91]],seats:''},
 'macan':{size:[1536,1024],base:0.23,
 body:'M290 720 L290 608 Q302 574 336 553 L371 513 L532 480 Q609 387 675 362 Q829 332 1017 351 Q1139 372 1194 448 L1226 495 L1240 557 L1248 673 L1193 738 L1100 754 L908 781 L733 796 L370 760Z',
 holes:['M548 476 Q618 392 679 379 Q798 357 921 375 L876 476Z','M954 377 Q1058 371 1142 430 L1155 462 Q1062 480 913 475Z','M309 565 Q340 524 374 512 L378 534 L344 571Z','M625 562 Q661 523 710 510 Q768 498 772 517 Q778 543 735 558 L661 573Z','M300 594 L566 592 L580 652 L301 659Z','M586 599 L722 594 L735 656 L599 665Z','M371 654 L510 660 L509 692 L372 688Z','M315 693 L615 695 L624 716 L319 713Z','M629 695 L698 692 L692 712 L647 713Z','M767 757 C748 660 776 581 827 590 C905 597 935 725 896 793 C851 851 792 826 767 757Z','M1138 707 C1123 628 1156 562 1191 576 C1242 596 1251 708 1208 755 C1178 778 1147 756 1138 707Z'],wheels:[[839,706,52,99],[1193,670,29,76]],seats:'M714 466 Q721 417 743 410 L764 419 L777 470Z M793 463 Q795 421 815 416 L832 465Z'},
 'cayenne':{size:[1536,1024],base:0.33,
 body:'M258 726 L265 606 Q277 577 302 551 L332 511 L502 476 Q577 391 647 357 Q815 329 1003 344 Q1112 360 1186 429 L1238 482 L1256 534 L1278 658 L1217 744 L1106 762 L924 789 L751 812 L334 777Z',
 holes:['M518 472 Q592 388 652 372 Q792 351 927 365 L877 478Z','M954 369 Q1089 363 1166 437 L1180 464 Q1065 486 916 477Z','M294 565 Q314 526 345 511 L362 520 L347 557Z','M618 568 Q647 531 709 509 Q760 495 772 517 Q772 549 740 562Z','M271 598 L577 594 L580 668 L270 671Z','M585 615 L720 611 L730 669 L590 678Z','M365 680 L506 684 L507 721 L365 717Z','M272 694 L356 697 L356 721 L269 717Z','M612 710 L737 709 L729 729 L625 733Z','M772 773 C751 678 787 588 832 593 C909 600 935 744 892 812 C850 858 794 839 772 773Z','M1147 728 C1133 645 1160 575 1202 585 C1257 599 1275 728 1222 775 C1188 800 1155 774 1147 728Z'],wheels:[[839,718,52,105],[1202,686,33,82]],seats:'M703 466 Q709 416 735 410 L756 417 L770 469Z M786 465 Q794 414 814 413 L831 464Z'}
};

const colours = new Map();
const rgb = hex => { if(!colours.has(hex)) colours.set(hex,hex.match(/\w\w/g).map(value => parseInt(value,16))); return colours.get(hex); };
// Material transform keeps local shading, specular highlights and image texture.
export function materialPixel(r,g,b, target, baseline=0.5) {
 const y=(r*.2126+g*.7152+b*.0722)/255;
 const [tr,tg,tb]=rgb(target);
 const ty=(tr*.2126+tg*.7152+tb*.0722)/255;
 const light=Math.min(1,Math.pow(y/baseline,.86)*ty);
 const spec=Math.max(0,(y-.7)/.3)*.65;
 return [tr,tg,tb].map(c=>Math.round(Math.min(255,(c/Math.max(ty,.01)*light)*(1-spec)+255*spec)));
}

export function createPhotoRenderer(canvas, fallback, onState) {
 let revision=0;
 const cache=new Map();
 const load=src=>{
  if(!cache.has(src)) cache.set(src,new Promise((resolve,reject)=>{
   const image=new Image(); image.onload=()=>resolve(image); image.onerror=()=>{cache.delete(src);reject(new Error('Image unavailable'));}; image.src=src;
  }));
  return cache.get(src);
 };
 return async function render(model,finish,configuration,view) {
  const ticket=++revision;
  onState('loading');
  const source=view==='interior'?'assets/models/interior-material.webp':model.image;
  try {
   const image=await load(source);
   if(ticket!==revision) return;
   const width=image.naturalWidth,height=image.naturalHeight;
   const work=document.createElement('canvas'); work.width=width;work.height=height;
   const context=work.getContext('2d',{willReadFrequently:true});
   context.drawImage(image,0,0);
   const pixels=context.getImageData(0,0,width,height);
   if(view==='interior') {
    // Cognac material is isolated by chroma, leaving black trim and glass alone.
    if(configuration.interior==='black') for(let i=0;i<pixels.data.length;i+=4){
     const r=pixels.data[i],g=pixels.data[i+1],b=pixels.data[i+2];
     const amount=Math.min(1,Math.max(0,(r-g-7)/18))*Math.min(1,Math.max(0,(g-b-5)/14));
     if(!amount)continue;
     const output=materialPixel(r,g,b,'#272a29',.37);
     for(let c=0;c<3;c++)pixels.data[i+c]+= (output[c]-pixels.data[i+c])*amount;
    }
   } else {
    const mask=photoMasks[model.id];
    const layer=document.createElement('canvas');layer.width=width;layer.height=height;
    const brush=layer.getContext('2d',{willReadFrequently:true});
    brush.fillStyle='#fff';brush.fill(new Path2D(mask.body));
    brush.globalCompositeOperation='destination-out';
    for(const hole of mask.holes)brush.fill(new Path2D(hole));
    const paint=brush.getImageData(0,0,width,height).data;
    brush.clearRect(0,0,width,height);brush.globalCompositeOperation='source-over';
    for(const [x,y,rx,ry] of mask.wheels){brush.beginPath();brush.ellipse(x,y,rx,ry,0,0,Math.PI*2);brush.fill();}
    const wheels=brush.getImageData(0,0,width,height).data;
    brush.clearRect(0,0,width,height);
    // Only the 718 source has clearly exposed seat leather. Keep the other
    // models' reflective glazing untouched; compare their leather in Interior.
    if(model.id==='718' && mask.seats)brush.fill(new Path2D(mask.seats));
    const seats=brush.getImageData(0,0,width,height).data;
    for(let i=0;i<pixels.data.length;i+=4){
     const r=pixels.data[i],g=pixels.data[i+1],b=pixels.data[i+2];
     let amount=paint[i+3]/255,target=finish.color,base=mask.base;
     if(wheels[i+3] && Math.max(r,g,b)-Math.min(r,g,b)<35 && Math.max(r,g,b)>60){amount=wheels[i+3]/255;target=configuration.wheel==='dark'?'#515857':'#b8bdbb';base=.55;}
     if(seats[i+3]){amount=seats[i+3]/255*.65;target=configuration.interior==='tan'?'#9a6038':'#272a29';base=model.id==='718'?.32:.14;}
     if(!amount)continue;
     const output=materialPixel(r,g,b,target,base);
     for(let c=0;c<3;c++)pixels.data[i+c]+=(output[c]-pixels.data[i+c])*amount;
    }
   }
   context.putImageData(pixels,0,0);
   canvas.width=width;canvas.height=height;
   canvas.getContext('2d').drawImage(work,0,0);
   canvas.setAttribute('aria-label',view==='interior'?`${configuration.interior==='tan'?'Cognac':'Black'} leather concept interior`:`${model.name} in ${finish.name}, ${configuration.wheel==='dark'?'satin dark':'brushed silver'} wheels`);
   fallback.hidden=true;canvas.hidden=false;onState('ready');
  } catch {
   if(ticket!==revision)return;
   fallback.src=source;fallback.alt=view==='interior'?'Concept leather interior reference':model.alt;fallback.hidden=false;canvas.hidden=true;onState('error');
  }
 };
}
