let body = document.querySelector("body");
body.style.backgroundColor = "black";
let h=0;
let k=0;
let j=0;
let m=0;
let n=0;
let totaltransacction=document.getElementById("totaltransacction");
let incomebutton=document.querySelector('input[value="income"]');
let expensebutton=document.querySelector('input[value="expense"]');
let parentdiv=document.getElementById("div71");
let menu=document.getElementById("imgmen");
let menu1=document.getElementById("show");
let showmenu=document.getElementById("show");
let e=0;
let q=0;
let z=0;
let w=0;
let b=0;
let category=document.getElementById("category");
let transaction=document.getElementById("transaction");
let amount=document.getElementById("inp2");
let clearall=document.getElementById("imgdel");
let a=0;
let f=0;
let l=0;
let o=0;
let r=0;
let description=document.getElementById("inp1");
let realincome=document.getElementById("five");
let realexpense=document.getElementById("eight");
let realbalance=document.getElementById("three");
let s=0;
let c=0;
let p=0;
let d=0;
let g=0;
let a1=0;
let a2=0;
let a3=0;
let a4=0;
let a5=0;
let zero1=document.getElementById("zero");
let zero2=document.getElementById("yui");
let t=0;
let v=0;
let x=0;
let u=0;
let i=0;
transaction.addEventListener("click",function(){

 if(incomebutton.checked){
    if(category.value=="food"){
       let newdiv1= document.createElement("div");
       newdiv1.classList.add("newdiv1","incomeTransaction");
       newdiv1.classList.add("newdiv1");
       parentdiv.prepend(newdiv1);
       t=t+1;
       zero1.textContent=t+v+x+u+i;
       parentdiv.style.height=newdiv1.style.top + parentdiv.style.height;
       let img=document.createElement("img");
       img.classList.add("img45");
       img.src="https://cdn-icons-png.flaticon.com/512/1046/1046784.png";
       newdiv1.appendChild(img);
       let foodtext=document.createElement("div");
       foodtext.classList.add("foodtext");
       foodtext.textContent="Food"
       newdiv1.appendChild(foodtext);
       let date1=document.createElement("div");
       date1.classList.add("date123");
       let newdate=new Date();
       let day=newdate.getDay();
       let date=newdate.getDate();
       let month=newdate.getMonth();
       let year=newdate.getFullYear();
       let hour=newdate.getHours();
       let minute=newdate.getMinutes();
       if(minute<10){
        newminute='0' + minute;
        date1.textContent=day + "/" + month + "/" + year +
       " | " + hour + ":" + newminute;
       }
       else{
       date1.textContent=day + "/" + month + "/" + year +
       " | " + hour + ":" + minute;
       }
         newdiv1.appendChild(date1);
       let income=document.createElement("div");
       income.classList.add("income69");
       income.textContent="income";
       newdiv1.appendChild(income);
        let amountincome1=document.createElement("div");
       amountincome1.classList.add("amountincome1");
       amountincome1.textContent='+'+ '₹' + amount.value;
       newdiv1.appendChild(amountincome1);
         h=h+Number(amount.value);
        let img22=document.createElement("img");
       img22.classList.add("img46");
       img22.src="https://www.shutterstock.com/shutterstock/videos/3838736341/thumb/1.jpg?ip=x480";
       newdiv1.appendChild(img22);
       w=w+1;
          totaltransacction.textContent=(w+e+b+q+z+a+f+l+o+r);
         img22.addEventListener("click",function(){
          newdiv1.remove();
          h=h-Number(amount.value);
          w=w-1;
          totaltransacction.textContent=(w+e+b+q+z+a+f+l+o+r);
           t=t-1;
           zero1.textContent=t+v+x+u+i;
          realincome.textContent=h;
          realincome.textContent='₹+'+String(j+k+h+n+m);
          realbalance.textContent='₹'+String(h+k+j+n+m-(c+d+g+p+s));
   
})
    }
    if(category.value=="Recharge"){
       let newdiv12= document.createElement("div");
       newdiv12.classList.add("newdiv12","incomeTransaction");
       newdiv12.classList.add("newdiv12");
       parentdiv.prepend(newdiv12);
       v=v+1;
       zero1.textContent=t+v+x+i+u;
       parentdiv.style.height=newdiv12.style.top + parentdiv.style.height;
       let img1=document.createElement("img");
       img1.classList.add("i");
       img1.src="https://static.vecteezy.com/system/resources/thumbnails/034/825/091/small_2x/mobile-recharge-phone-calling-icon-symbol-design-vector.jpg";
       newdiv12.appendChild(img1);
       let rechargetext=document.createElement("div");
       rechargetext.classList.add("rechargetext");
       rechargetext.textContent="Phone Recharge"
       newdiv12.appendChild(rechargetext);
       let date12=document.createElement("div");
       date12.classList.add("date124");
       let newdate=new Date();
       let day=newdate.getDay();
       let date=newdate.getDate();
       let month=newdate.getMonth();
       let year=newdate.getFullYear();
       let hour=newdate.getHours();
       let minute=newdate.getMinutes();
       if(minute<10){
        newminute='0' + minute;
        date12.textContent=day + "/" + month + "/" + year +
       " | " + hour + ":" + newminute;
       }
       else{
       date12.textContent=day + "/" + month + "/" + year +
       " | " + hour + ":" + minute;
       }
         newdiv12.appendChild(date12);
       let income1=document.createElement("div");
       income1.classList.add("income70");
       income1.textContent="income";
       newdiv12.appendChild(income1);
        let amountincome12=document.createElement("div");
       amountincome12.classList.add("amountincome12");
          amountincome12.textContent="+₹"+amount.value;
       newdiv12.appendChild(amountincome12);
          k=k+Number(amount.value);
        let img23=document.createElement("img");
       img23.classList.add("img47");
       img23.src="https://www.shutterstock.com/shutterstock/videos/3838736341/thumb/1.jpg?ip=x480";
       newdiv12.appendChild(img23);
         e=e+1;
          totaltransacction.textContent=(w+e+b+q+z+a+f+l+o+r);
       img23.addEventListener("click",function(){
          newdiv12.remove();
          k=k-Number(amount.value);
           e=e-1;
          totaltransacction.textContent=(w+e+b+q+z+a+f+l+o+r);
          realincome.textContent=k;
            v=v-1;
           zero1.textContent=t+v+x+u+i;
          realincome.textContent='₹+'+String(j+k+h+n+m);
          realbalance.textContent='₹'+String(h+k+j+n+m-(c+d+g+p+s));
         
})
    }
    if(category.value=="shopping"){
       let newdiv13= document.createElement("div");
       newdiv13.classList.add("newdiv13");
       newdiv13.classList.add("newdiv13","incomeTransaction");
       parentdiv.prepend(newdiv13);
      x=x+1;
       zero1.textContent=t+v+x+i+u;
       parentdiv.style.height=newdiv13.style.top + parentdiv.style.height;
       let img2=document.createElement("img");
       img2.classList.add("i1");
       img2.src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1-5dTZihrQ_qY_vSON_ITFXxMpQJxbnsYXw&s";
       newdiv13.appendChild(img2);
       let shoppingtext=document.createElement("div");
       shoppingtext.classList.add("shoppingtext");
       shoppingtext.textContent="Shopping"
       newdiv13.appendChild(shoppingtext);
       let date13=document.createElement("div");
       date13.classList.add("date125");
       let newdate=new Date();
       let day=newdate.getDay();
       let date=newdate.getDate();
       let month=newdate.getMonth();
       let year=newdate.getFullYear();
       let hour=newdate.getHours();
       let minute=newdate.getMinutes();
       if(minute<10){
        newminute='0' + minute;
        date13.textContent=day + "/" + month + "/" + year +
       " | " + hour + ":" + newminute;
       }
       else{
       date13.textContent=day + "/" + month + "/" + year +
       " | " + hour + ":" + minute;
       }
         newdiv13.appendChild(date13);
       let income2=document.createElement("div");
       income2.classList.add("income71");
       income2.textContent="income";
       newdiv13.appendChild(income2);
        let amountincome13=document.createElement("div");
       amountincome13.classList.add("amountincome13");
       amountincome13.textContent='+'+ '₹' + amount.value;
       newdiv13.appendChild(amountincome13);
          j=j+Number(amount.value);
        let img24=document.createElement("img");
       img24.classList.add("img48");
       img24.src="https://www.shutterstock.com/shutterstock/videos/3838736341/thumb/1.jpg?ip=x480";
       newdiv13.appendChild(img24);
        b=b+1;
        totaltransacction.textContent=(w+e+b+q+z+a+f+l+o+r);
        img24.addEventListener("click",function(){
          newdiv13.remove();
          j=j-Number(amount.value);
             b=b-1;
          totaltransacction.textContent=(w+e+b+q+z+a+f+l+o+r);
          realincome.textContent=j;
            x=x-1;
           zero1.textContent=t+v+x+u+i;
          realincome.textContent='₹+'+String(j+k+h+n+m);
          realbalance.textContent='₹'+String(h+k+j+n+m-(c+d+g+p+s));
         
})
    }
    if(category.value=="bills"){

   let newdiv14 = document.createElement("div");
   newdiv14.classList.add("newdiv14","incomeTransaction");
   newdiv14.classList.add("newdiv14");
   parentdiv.prepend(newdiv14);
      i=i+1;
       zero1.textContent=t+v+x+i+u;
   let img3 = document.createElement("img");
   img3.classList.add("i2");
   img3.src="https://static.vecteezy.com/system/resources/previews/067/180/613/non_2x/money-coins-and-green-paper-bills-icon-symbol-illustration-vector.jpg";
   newdiv14.appendChild(img3);

   let billstext = document.createElement("div");
   billstext.classList.add("billstext");
   billstext.textContent="Bills";
   newdiv14.appendChild(billstext);

   let date14 = document.createElement("div");
   date14.classList.add("date126");

   let newdate = new Date();
   let date = newdate.getDate();
   let month = newdate.getMonth()+1;
   let year = newdate.getFullYear();
   let hour = newdate.getHours();
   let minute = newdate.getMinutes();

   if(minute<10){
      date14.textContent=date+"/"+month+"/"+year+
      " | "+hour+":0"+minute;
   }
   else{
      date14.textContent=date+"/"+month+"/"+year+
      " | "+hour+":"+minute;
   }

   newdiv14.appendChild(date14);

   let income2=document.createElement("div");
   income2.classList.add("income72");
   income2.textContent="Income";
   newdiv14.appendChild(income2);

   let amountincome14=document.createElement("div");
   amountincome14.classList.add("amountincome14");
   amountincome14.textContent="+₹"+amount.value;
   newdiv14.appendChild(amountincome14);
      m=m+Number(amount.value);
   let img25=document.createElement("img");
   img25.classList.add("img49");
   img25.src="https://www.shutterstock.com/shutterstock/videos/3838736341/thumb/1.jpg?ip=x480";
   newdiv14.appendChild(img25);
    q=q+1;
         totaltransacction.textContent=(w+e+b+q+z+a+f+l+o+r);
    img25.addEventListener("click",function(){
          newdiv14.remove();
          m=m-Number(amount.value);
          realincome.textContent=m;
             q=q-1;
          totaltransacction.textContent=(w+e+b+q+z+a+f+l+o+r);
            u=u-1;
           zero1.textContent=t+v+x+u+i;
          realincome.textContent='₹+'+String(j+k+h+n+m);
          realbalance.textContent='₹'+String(h+k+j+n+m-(c+d+g+p+s));
         
})
}
if(category.value=="others"){

   let newdiv15 = document.createElement("div");
   newdiv15.classList.add("newdiv15");
   newdiv15.classList.add("newdiv15","incomeTransaction");
   parentdiv.prepend(newdiv15);
        u=u+1;
       zero1.textContent=t+v+x+i+u;
   let img4 = document.createElement("img");
   img4.classList.add("i3");
   img4.src="https://img.icons8.com/ios_filled/1200/more.jpg";
   newdiv15.appendChild(img4);

   let otherstext = document.createElement("div");
   otherstext.classList.add("otherstext");
   otherstext.textContent=description.value;
   newdiv15.appendChild(otherstext);

   let date15 = document.createElement("div");
   date15.classList.add("date127");

   let newdate = new Date();
   let date = newdate.getDate();
   let month = newdate.getMonth()+1;
   let year = newdate.getFullYear();
   let hour = newdate.getHours();
   let minute = newdate.getMinutes();

   if(minute<10){
      date15.textContent=date+"/"+month+"/"+year+
      " | "+hour+":0"+minute;
   }
   else{
      date15.textContent=date+"/"+month+"/"+year+
      " | "+hour+":"+minute;
   }

   newdiv15.appendChild(date15);

   let income2=document.createElement("div");
   income2.classList.add("income73");
   income2.textContent="Income";
   newdiv15.appendChild(income2);

   let amountincome15=document.createElement("div");
   amountincome15.classList.add("amountincome15");
   amountincome15.textContent="+₹"+amount.value;
   newdiv15.appendChild(amountincome15);
      n=n+Number(amount.value);
   let img26=document.createElement("img");
   img26.classList.add("img50");
   img26.src="https://www.shutterstock.com/shutterstock/videos/3838736341/thumb/1.jpg?ip=x480";
   newdiv15.appendChild(img26);
    z=z+1;
          totaltransacction.textContent=(w+e+b+q+z+a+f+l+o+r);
    img26.addEventListener("click",function(){
          newdiv15.remove();
          n=n-Number(amount.value);
          realincome.textContent=n;
             z=z-1;
          totaltransacction.textContent=(w+e+b+q+z+a+f+l+o+r);
            i=i-1;
           zero1.textContent=t+v+x+u+i;
          realincome.textContent='₹+'+String(j+k+h+n+m);
          realbalance.textContent='₹'+String(h+k+j+n+m-(c+d+g+p+s));
          
})
} 
realincome.textContent='₹'+'+'+String(j+k+h+n+m);

}
else if(expensebutton.checked){
     if(category.value=="food"){

   let newdiv16 = document.createElement("div");
   newdiv16.classList.add("newdiv16");
   newdiv16.classList.add("newdiv16","expenseTransaction");
   parentdiv.prepend(newdiv16);
   a1=a1+1;
       zero2.textContent=a2+a3+a5+a4+a1;
   let img5 = document.createElement("img");
   img5.classList.add("i4");
   img5.src="https://cdn-icons-png.flaticon.com/512/1046/1046784.png";
   newdiv16.appendChild(img5);

   let foodtext=document.createElement("div");
   foodtext.classList.add("foodtext2");
   foodtext.textContent="Food";
   newdiv16.appendChild(foodtext);

   let date16=document.createElement("div");
   date16.classList.add("date128");

   let newdate=new Date();
   let date=newdate.getDate();
   let month=newdate.getMonth()+1;
   let year=newdate.getFullYear();
   let hour=newdate.getHours();
   let minute=newdate.getMinutes();

   if(minute<10){
      date16.textContent=date+"/"+month+"/"+year+
      " | "+hour+":0"+minute;
   }
   else{
      date16.textContent=date+"/"+month+"/"+year+
      " | "+hour+":"+minute;
   }

   newdiv16.appendChild(date16);

   let expense2=document.createElement("div");
   expense2.classList.add("expense69");
   expense2.textContent="Expense";
   newdiv16.appendChild(expense2);

   let amountexpense16=document.createElement("div");
   amountexpense16.classList.add("amountexpense16");
   amountexpense16.textContent="-₹"+amount.value;
   newdiv16.appendChild(amountexpense16);

   let img27=document.createElement("img");
   img27.classList.add("img51");
   img27.src="https://www.shutterstock.com/shutterstock/videos/3838736341/thumb/1.jpg?ip=x480";
   newdiv16.appendChild(img27);
   s=s+Number(amount.value);
       a=a+1;
          totaltransacction.textContent=(w+e+b+q+z+a+f+l+o+r);
    img27.addEventListener("click",function(){
          newdiv16.remove();
          s=s-Number(amount.value);
             a=a-1;
          totaltransacction.textContent=(w+e+b+q+z+a+f+l+o+r);
          realexpense.textContent=s;
           a1=a1-1;
            zero2.textContent=a2+a3+a5+a4+a1;
          realexpense.textContent='₹+'+String(c+d+g+p+s);
          realbalance.textContent='₹'+String(h+k+j+n+m-(c+d+g+p+s));
})
}
if(category.value=="Recharge"){

   let newdiv17 = document.createElement("div");
   newdiv17.classList.add("newdiv17");
   newdiv17.classList.add("newdiv17","expenseTransaction");
   parentdiv.prepend(newdiv17);
    a2=a2+1;
       zero2.textContent=a2+a3+a5+a4+a1;
   let img6 = document.createElement("img");
   img6.classList.add("i5");
   img6.src="https://static.vecteezy.com/system/resources/thumbnails/034/825/091/small_2x/mobile-recharge-phone-calling-icon-symbol-design-vector.jpg";
   newdiv17.appendChild(img6);

   let rechargetext=document.createElement("div");
   rechargetext.classList.add("rechargetext2");
   rechargetext.textContent="Recharge";
   newdiv17.appendChild(rechargetext);

   let date17=document.createElement("div");
   date17.classList.add("date129");

   let newdate=new Date();
   let date=newdate.getDate();
   let month=newdate.getMonth()+1;
   let year=newdate.getFullYear();
   let hour=newdate.getHours();
   let minute=newdate.getMinutes();

   if(minute<10){
      date17.textContent=date+"/"+month+"/"+year+
      " | "+hour+":0"+minute;
   }
   else{
      date17.textContent=date+"/"+month+"/"+year+
      " | "+hour+":"+minute;
   }

   newdiv17.appendChild(date17);

   let expense2=document.createElement("div");
   expense2.classList.add("expense70");
   expense2.textContent="Expense";
   newdiv17.appendChild(expense2);

   let amountexpense17=document.createElement("div");
   amountexpense17.classList.add("amountexpense17");
   amountexpense17.textContent="-" + "₹"+amount.value;
   newdiv17.appendChild(amountexpense17);
    realexpense.textContent='+'+ '₹' + amount.value;
   let img28=document.createElement("img");
   img28.classList.add("img52");
   img28.src="https://www.shutterstock.com/shutterstock/videos/3838736341/thumb/1.jpg?ip=x480";
   newdiv17.appendChild(img28);
     c=c+Number(amount.value);
       f=f+1;
          totaltransacction.textContent=(w+e+b+q+z+a+f+l+o+r);
         img28.addEventListener("click",function(){
          newdiv17.remove();
          c=c-Number(amount.value);
          realexpense.textContent=c;
             f=f-1;
          totaltransacction.textContent=(w+e+b+q+z+a+f+l+o+r);
           a2=a2+1;
           zero2.textContent=a2+a3+a5+a4+a1;
          realexpense.textContent='₹+'+String(c+d+g+p+s);
          realbalance.textContent='₹'+String(h+k+j+n+m-(c+d+g+p+s));

})
   
}
if(category.value=="shopping"){

   let newdiv18 = document.createElement("div");
   newdiv18.classList.add("newdiv18");
   newdiv18.classList.add("newdiv18","expenseTransaction");
   parentdiv.prepend(newdiv18);
     a3=a3+1;
       zero2.textContent=a2+a3+a5+a4+a1;
   let img7 = document.createElement("img");
   img7.classList.add("i6");
   img7.src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1-5dTZihrQ_qY_vSON_ITFXxMpQJxbnsYXw&s";
   newdiv18.appendChild(img7);

   let shoppingtext=document.createElement("div");
   shoppingtext.classList.add("shoppingtext2");
   shoppingtext.textContent="Shopping";
   newdiv18.appendChild(shoppingtext);

   let date18=document.createElement("div");
   date18.classList.add("date130");

   let newdate=new Date();
   let date=newdate.getDate();
   let month=newdate.getMonth()+1;
   let year=newdate.getFullYear();
   let hour=newdate.getHours();
   let minute=newdate.getMinutes();

   if(minute<10){
      date18.textContent=date+"/"+month+"/"+year+
      " | "+hour+":0"+minute;
   }
   else{
      date18.textContent=date+"/"+month+"/"+year+
      " | "+hour+":"+minute;
   }

   newdiv18.appendChild(date18);

   let expense2=document.createElement("div");
   expense2.classList.add("expense71");
   expense2.textContent="Expense";
   newdiv18.appendChild(expense2);

   let amountexpense18=document.createElement("div");
   amountexpense18.classList.add("amountexpense18");
   amountexpense18.textContent="-" +"₹"+amount.value;
   newdiv18.appendChild(amountexpense18);
   realexpense.textContent='+'+ '₹' + amount.value;
   let img29=document.createElement("img");
   img29.classList.add("img53");
   img29.src="https://www.shutterstock.com/shutterstock/videos/3838736341/thumb/1.jpg?ip=x480";
   newdiv18.appendChild(img29);
   g=g+Number(amount.value);
     l=l+1;
          totaltransacction.textContent=(w+e+b+q+z+a+f+l+o+r);
       img29.addEventListener("click",function(){
          newdiv18.remove();
          g=g-Number(amount.value);
          realexpense.textContent=g;
             l=l-1;
          totaltransacction.textContent=(w+e+b+q+z+a+f+l+o+r);
           a3=a3+1;
           zero2.textContent=a2+a3+a5+a4+a1;
          realexpense.textContent='₹+'+String(c+d+g+p+s);
          realbalance.textContent='₹'+String(h+k+j+n+m-(c+d+g+p+s));
})
    
}
if(category.value=="bills"){

   let newdiv19 = document.createElement("div");
   newdiv19.classList.add("newdiv19");
   newdiv19.classList.add("newdiv19","expenseTransaction");
   parentdiv.prepend(newdiv19);
    a4=a4+1;
       zero2.textContent=a2+a3+a5+a4+a1;
   let img8 = document.createElement("img");
   img8.classList.add("i7");
   img8.src="https://static.vecteezy.com/system/resources/previews/067/180/613/non_2x/money-coins-and-green-paper-bills-icon-symbol-illustration-vector.jpg";
   newdiv19.appendChild(img8);

   let billstext=document.createElement("div");
   billstext.classList.add("billstext2");
   billstext.textContent="Bills";
   newdiv19.appendChild(billstext);

   let date19=document.createElement("div");
   date19.classList.add("date131");

   let newdate=new Date();
   let date=newdate.getDate();
   let month=newdate.getMonth()+1;
   let year=newdate.getFullYear();
   let hour=newdate.getHours();
   let minute=newdate.getMinutes();

   if(minute<10){
      date19.textContent=date+"/"+month+"/"+year+
      " | "+hour+":0"+minute;
   }
   else{
      date19.textContent=date+"/"+month+"/"+year+
      " | "+hour+":"+minute;
   }

   newdiv19.appendChild(date19);

   let expense2=document.createElement("div");
   expense2.classList.add("expense72");
   expense2.textContent="Expense";
   newdiv19.appendChild(expense2);

   let amountexpense19=document.createElement("div");
   amountexpense19.classList.add("amountexpense19");
   amountexpense19.textContent="-"+"₹"+amount.value;
   newdiv19.appendChild(amountexpense19);
   realexpense.textContent='+'+ '₹' + amount.value;
   let img30=document.createElement("img");
   img30.classList.add("img54");
   img30.src="https://www.shutterstock.com/shutterstock/videos/3838736341/thumb/1.jpg?ip=x480";
   newdiv19.appendChild(img30);
   p=p+Number(amount.value);
     o=o+1;
          totaltransacction.textContent=(w+e+b+q+z+a+f+l+o+r);
       img30.addEventListener("click",function(){
          newdiv19.remove();
          p=p-Number(amount.value);
             o=o-1;
          totaltransacction.textContent=(w+e+b+q+z+a+f+l+o+r);
           a4=a4+1;
            zero2.textContent=a2+a3+a5+a4+a1;
          realexpense.textContent=p;
          realexpense.textContent='₹+'+String(c+d+g+p+s);
          realbalance.textContent='₹'+String(h+k+j+n+m-(c+d+g+p+s));
})
    
}
if(category.value=="others"){

   let newdiv20 = document.createElement("div");
   newdiv20.classList.add("newdiv20");
   newdiv20.classList.add("newdiv20","expenseTransaction");
   parentdiv.prepend(newdiv20);
    a5=a5+1;
       zero2.textContent=a2+a3+a5+a4+a1;
   let img9 = document.createElement("img");
   img9.classList.add("i8");
   img9.src="https://img.icons8.com/ios_filled/1200/more.jpg";
   newdiv20.appendChild(img9);
   let otherstext=document.createElement("div");
   otherstext.classList.add("otherstext2");
   otherstext.textContent="Others";
   newdiv20.appendChild(otherstext);

   let date20=document.createElement("div");
   date20.classList.add("date132");

   let newdate=new Date();
   let date=newdate.getDate();
   let month=newdate.getMonth()+1;
   let year=newdate.getFullYear();
   let hour=newdate.getHours();
   let minute=newdate.getMinutes();

   if(minute<10){
      date20.textContent=date+"/"+month+"/"+year+
      " | "+hour+":0"+minute;
   }
   else{
      date20.textContent=date+"/"+month+"/"+year+
      " | "+hour+":"+minute;
   }

   newdiv20.appendChild(date20);

   let expense2=document.createElement("div");
   expense2.classList.add("expense73");
   expense2.textContent="Expense";
   newdiv20.appendChild(expense2);

   let amountexpense20=document.createElement("div");
   amountexpense20.classList.add("amountexpense20");
   amountexpense20.textContent="-"+"₹"+amount.value;
   newdiv20.appendChild(amountexpense20);
   realexpense.textContent='+'+ '₹' + amount.value;
   let img31=document.createElement("img");
   img31.classList.add("img55");
   img31.src="https://www.shutterstock.com/shutterstock/videos/3838736341/thumb/1.jpg?ip=x480";
   newdiv20.appendChild(img31);
   d=d+Number(amount.value);
     r=r+1;
          totaltransacction.textContent=(w+e+b+q+z+a+f+l+o+r);
       img31.addEventListener("click",function(){
          newdiv20.remove();
          d=d-Number(amount.value);
             r=r-1;
          totaltransacction.textContent=(w+e+b+q+z+a+f+l+o+r);
           a5=a5+1;
           zero2.textContent=a2+a3+a5+a4+a1;
          realexpense.textContent=d;
          realexpense.textContent='₹+'+String(c+d+g+p+s);
          realbalance.textContent='₹'+String(h+k+j+n+m-(c+d+g+p+s));

})
}
 realexpense.textContent='₹'+'-'+String(c+d+g+p+s);
}
realbalance.textContent='₹'+String(h+k+j+n+m-(c+d+g+p+s));
})
clearall.addEventListener("click",function(){
   location.reload();
})
menu.addEventListener("click",function(){
   menu1.style.display="block"
})
transaction.addEventListener("click",function(){

   // transaction create karne wala sara code

});
showmenu.addEventListener("change",function(){

   let incomes=document.querySelectorAll(".incomeTransaction");
   let expenses=document.querySelectorAll(".expenseTransaction");

   if(showmenu.value==="showincome"){

      incomes.forEach(item=>{
         item.style.display="flex";
      });

      expenses.forEach(item=>{
         item.style.display="none";
      });

   }

   else if(showmenu.value==="showexpense"){

      incomes.forEach(item=>{
         item.style.display="none";
      });

      expenses.forEach(item=>{
         item.style.display="flex";
      });

   }

   else if(showmenu.value==="showall"){

      incomes.forEach(item=>{
         item.style.display="flex";
      });

      expenses.forEach(item=>{
         item.style.display="flex";
      });

   }

});