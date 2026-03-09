let out=document.getElementById("output");


function show(step, books){
    out.innerHTML+= `<div class="step"><b>${step}</b> ${books.join(', ')}</div>`;
}
let books=['Maths', 'Science', 'English'];
show ("Starting Books: " , books);

books.push('History');
show ("After push: ", books);

books.unshift('Geography');
show ("After unshift:",books);

books.copyWithin(1,0,1);
show("After copyWithin:",books);

books.pop();
show("After pop:",books);

books.shift();
show("After shift:",books);


books.splice(0,1);//start from index 1 and remove 2 elements
show("After splice:",books);

let newarrivals=['Computer Science', 'Chemistry'];
books=books.concat(newarrivals);
show("After concat:",books);

let nested=['Biology',['Geo','Civics']];
let flat=nested.flat();
show("After flat:",flat);

let small = books.slice(1,3);
show("After slice:",small);

out.innerHTML+= `<div class="step"><b>toString:</b> ${books.toString()}</div>`;
out.innerHTML+=`<div class="step"><b>join:</b> ${books.join(' | ')}</div>`;

out.innerHTML+=`<div class="step highlight"><b>Total Books:</b> ${books.length}</div>`;

books[0]="Philosophy";
show("After updating index 0:",books);

out.innerHTML+=`<div class="step"><b>forEach(positions)</b>`;
books.forEach((book,index)=>{
    out.innerHTML+=`book ${index}: ${book}<br>`;

});
out.innerHTML+=`</div>`;