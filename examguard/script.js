const EXAMS = {
  "Software Engineering": [
    ["Which software process model develops the system through repeated cycles of development and feedback?", ["Waterfall model","Iterative model","V-Model","Big Bang model"],1],
    ["Which document describes functional and non-functional software requirements?", ["SRS","DFD","ER Diagram","Test Case"],0],
    ["What is the main purpose of software testing?", ["Write code faster","Find defects and verify requirements","Reduce documentation","Design databases"],1],
    ["Which principle gives a module one clear responsibility?", ["Encapsulation","Single Responsibility","Inheritance","Polymorphism"],1],
    ["What does Agile development emphasize?", ["Fixed requirements","Continuous customer collaboration and adaptation","No testing","Only documentation"],1],
    ["Which testing checks individual components in isolation?", ["System testing","Acceptance testing","Unit testing","Regression testing"],2],
    ["A use-case diagram primarily represents:", ["Database tables","Interactions between actors and a system","Source code","Network topology"],1],
    ["What is risk management concerned with?", ["Ignoring uncertain events","Identifying, analyzing and controlling project risks","Only reducing cost","Writing test scripts"],1],
    ["Which metric can estimate software size based on functionality?", ["Function points","Clock speed","RAM size","Pixel density"],0],
    ["Software maintenance is mainly performed to:", ["Delete the system","Correct, adapt or improve software after delivery","Avoid testing","Replace users"],1]
  ],
  "Agile Development & UI/UX Design": [
    ["What is a core principle of Agile development?", ["Avoid customer feedback","Respond to change","Complete all documentation first","Never change requirements"],1],
    ["Which Agile framework commonly uses sprints?", ["Scrum","Waterfall","Spiral","Prototype"],0],
    ["What does UX primarily focus on?", ["Database speed","Overall user experience","Server hardware","Source code length"],1],
    ["A wireframe is mainly used to:", ["Show interface structure","Store user data","Compile code","Encrypt passwords"],0],
    ["Which principle improves usability through consistent behavior?", ["Consistency","Randomization","Duplication","Obfuscation"],0],
    ["In Scrum, who prioritizes the product backlog?", ["Product Owner","Database Admin","Tester","Network Engineer"],0],
    ["What does a usability test discover?", ["How easily users complete tasks","CPU temperature","Database size","Network bandwidth"],0],
    ["Which design element guides users toward an important action?", ["Call-to-action","Primary key","Firewall","Compiler"],0],
    ["Responsive design means a UI:", ["Adapts to different screen sizes","Works only on desktop","Uses only images","Has no navigation"],0],
    ["A prototype is useful because it:", ["Allows early testing of an idea","Replaces all testing","Guarantees no bugs","Stores final data"],0]
  ],
  "Software Project Management": [
    ["What is a project milestone?", ["A significant point or event in a project","A programming language","A database table","A test case"],0],
    ["Which chart commonly visualizes a project schedule?", ["Gantt chart","ER diagram","Pie chart","Class diagram"],0],
    ["Project scope defines:", ["What the project includes and excludes","Only project cost","Only team salaries","Database structure"],0],
    ["Risk management begins with:", ["Risk identification","Project closure","Code deletion","Deployment only"],0],
    ["What is the critical path?", ["The longest sequence of dependent activities determining project duration","The cheapest task","A user interface path","A database query"],0],
    ["A Work Breakdown Structure divides a project into:", ["Manageable work packages","Only employees","Only risks","Only documents"],0],
    ["Which is a common project constraint?", ["Time","Font family","Screen brightness","Keyboard type"],0],
    ["Project quality management aims to:", ["Ensure deliverables meet requirements","Increase meetings","Remove testing","Avoid documentation"],0],
    ["Stakeholder management involves:", ["Identifying and engaging interested parties","Deleting requirements","Changing source code randomly","Replacing databases"],0],
    ["Project closure normally includes:", ["Final review and lessons learned","Starting requirements analysis","Ignoring results","Deleting records"],0]
  ],
  "Wireless Communication": [
    ["Which technology is commonly used for short-range wireless communication?", ["Bluetooth","Ethernet","USB cable","SATA"],0],
    ["Wi-Fi networks are based primarily on which IEEE family?", ["802.11","802.3","802.15.1 only","802.16 only"],0],
    ["What does RSSI indicate?", ["Received signal strength","Database capacity","CPU usage","Screen resolution"],0],
    ["Which technique allows multiple devices to share a communication channel?", ["Multiple access","Compilation","Indexing","Rendering"],0],
    ["What is attenuation?", ["Loss of signal strength","Increase in bandwidth","Data compression","Encryption key"],0],
    ["Which frequency bands are commonly used by Wi-Fi?", ["2.4 GHz and 5 GHz","100 MHz only","60 kHz only","1 Hz only"],0],
    ["What is handoff in mobile communication?", ["Transfer of a connection between cells","Deleting a connection","Encrypting a file","Creating a database"],0],
    ["A wireless access point primarily:", ["Connects wireless devices to a network","Compiles programs","Stores source code","Generates electricity"],0],
    ["What is interference?", ["Unwanted signal affecting communication","A type of database","A user interface","A programming loop"],0],
    ["Which factor can improve wireless coverage?", ["Appropriate antenna placement","Reducing all antennas","Removing access points","Increasing obstacles"],0]
  ],
  "Internet of Things": [
    ["What does IoT stand for?", ["Internet of Things","Internet of Tools","Input of Technology","Integrated Online Transfer"],0],
    ["An IoT sensor is used to:", ["Measure physical conditions","Compile code","Design websites","Store passwords"],0],
    ["Which protocol is lightweight and popular for IoT messaging?", ["MQTT","FTP","SMTP","HTML"],0],
    ["An actuator generally:", ["Performs an action based on a control signal","Only measures temperature","Stores webpages","Compiles software"],0],
    ["Which layer commonly connects sensors to networks?", ["Perception/device layer","Presentation layer only","Application database","Compiler layer"],0],
    ["Edge computing processes data:", ["Closer to where it is generated","Only in a remote database","Only inside browsers","Only on paper"],0],
    ["A smart thermostat is an example of:", ["IoT application","Operating system","Compiler","Spreadsheet"],0],
    ["Why is security important in IoT?", ["Connected devices can expose data and control systems","IoT has no data","Security is unrelated","Sensors cannot communicate"],0],
    ["What does a gateway do in many IoT systems?", ["Connects devices/networks and can process data","Only displays images","Deletes sensors","Creates passwords"],0],
    ["Cloud platforms in IoT are often used for:", ["Storage, processing and analytics","Keyboard input only","Screen calibration","Cable manufacturing"],0]
  ],
  "Applied Machine Learning": [
    ["What is supervised learning trained on?", ["Labeled data","Only unlabeled data","No data","Random hardware"],0],
    ["Which is a classification problem?", ["Predicting whether an email is spam","Predicting exact house price","Compressing an image","Sorting files"],0],
    ["What is overfitting?", ["Strong training performance but poor unseen-data performance","Model has no parameters","Model never trains","Data has no labels"],0],
    ["Which method can help reduce overfitting?", ["Regularization","Adding noise to every label","Removing validation","Using infinite features"],0],
    ["What is a feature?", ["An input variable used by a model","The final report only","A server cable","A password"],0],
    ["Which metric is commonly used for classification?", ["Accuracy","Disk RPM","Latency only","Pixel count"],0],
    ["A training set is used to:", ["Learn model parameters","Only present final results","Delete data","Create hardware"],0],
    ["What is a confusion matrix used for?", ["Evaluating classification predictions","Storing images","Scheduling tasks","Rendering webpages"],0],
    ["Why is data preprocessing important?", ["It prepares data for reliable model training","It eliminates the need for data","It replaces evaluation","It guarantees perfect accuracy"],0],
    ["Regression predicts:", ["Continuous numerical values","Only categories","Only images","Only passwords"],0]
  ],
  "Computer Vision": [
    ["What is computer vision primarily concerned with?", ["Understanding information from images or video","Managing databases","Routing packets","Writing spreadsheets"],0],
    ["Which library is widely used for computer vision in Python?", ["OpenCV","Flask only","MySQL","NodeMailer"],0],
    ["What is image classification?", ["Assigning an image to a category","Changing a password","Compressing a database","Creating a network"],0],
    ["Object detection identifies:", ["Objects and their locations in an image","Only image file size","Database rows","Network ports"],0],
    ["What is image segmentation?", ["Dividing an image into meaningful regions","Encrypting images","Deleting pixels","Changing filenames"],0],
    ["CNN stands for:", ["Convolutional Neural Network","Central Network Node","Computer Number Network","Continuous Neural Node"],0],
    ["What does a pixel represent?", ["A small element of an image","A database table","A network cable","A software license"],0],
    ["Image augmentation can:", ["Create varied training examples from images","Guarantee zero error","Delete labels","Replace the model"],0],
    ["What is face detection?", ["Locating faces in an image","Recognizing passwords","Detecting network cables","Measuring CPU speed"],0],
    ["Why is a validation set used?", ["To evaluate model performance during development","To replace training data completely","To store source code","To generate electricity"],0]
  ]
};

let subject="", questionIndex=0, selected=[], remaining=1800, timer=null, finalResult=null;
let scores=loadScores();

function loadScores(){try{return JSON.parse(localStorage.getItem("examguard_scores")||"{}")}catch(e){return {}}}
function saveScores(){localStorage.setItem("examguard_scores",JSON.stringify(scores))}
function resultCategory(percent){if(percent<50)return ["Bad","bad"];if(percent<75)return ["Average","average"];return ["Good","good"]}
function $(id){return document.getElementById(id)}
function show(id){$(id).classList.remove("hidden")}
function hide(id){$(id).classList.add("hidden")}

function enterDashboard(){hide("loginView");show("appView");renderDashboard()}

function renderDashboard(){
  const names=Object.keys(EXAMS);
  $("subjectGrid").innerHTML=names.map(name=>{
    const s=scores[name], pct=s?Math.round(s.percent):null, cat=s?resultCategory(pct):["Not attempted","not"];
    return `<div class="subject-card">
      <div><h4>${name}</h4><small>10 questions • 20 marks • 30 minutes</small></div>
      <div class="subject-score"><strong class="category-${cat[1]}">${pct===null?"—":pct+"%"}</strong><small class="category-${cat[1]}">${cat[0]}</small></div>
      <button class="outline start-exam" type="button" data-subject="${encodeURIComponent(name)}">Start →</button>
    </div>`;
  }).join("");
  document.querySelectorAll(".start-exam").forEach(btn=>btn.addEventListener("click",()=>startExam(decodeURIComponent(btn.dataset.subject))));

  const attempted=names.filter(n=>scores[n]);
  const average=attempted.length?Math.round(attempted.reduce((sum,n)=>sum+Number(scores[n].percent),0)/attempted.length):null;
  $("completedCount").textContent=attempted.length;
  $("overallAverage").textContent=average===null?"—":average+"%";
  const overall=average===null?["Not started","good"]:resultCategory(average);
  $("overallCategory").textContent=overall[0];
  $("overallCategory").className=overall[1]==="good"?"good":"category-"+overall[1];
  $("averageList").innerHTML=names.map(name=>{
    const s=scores[name], pct=s?Math.round(s.percent):0, cat=s?resultCategory(pct):["Not attempted","not"];
    return `<div class="average-row"><div class="average-name">${name}</div><div class="bar"><div style="width:${pct}%"></div></div><div class="average-score">${s?pct+"%":"—"}</div><div class="average-category category-${cat[1]}">${cat[0]}</div></div>`;
  }).join("");
}

function startExam(name){
  if(!EXAMS[name]){alert("This examination could not be loaded.");return;}
  subject=name;questionIndex=0;selected=new Array(EXAMS[name].length).fill(null);remaining=1800;
  if(timer)clearInterval(timer);
  hide("dashboard");hide("result");show("exam");
  $("examTitle").textContent=name;$("examBadge").textContent=name.toUpperCase();
  renderQuestion();updateTimer();timer=setInterval(()=>{remaining--;updateTimer();if(remaining<=0){clearInterval(timer);timer=null;submitExam(true)}},1000);
}
function updateTimer(){$("timer").textContent=String(Math.floor(remaining/60)).padStart(2,"0")+":"+String(remaining%60).padStart(2,"0")}
function renderQuestion(){
  const q=EXAMS[subject][questionIndex];
  $("questionNo").textContent=`Question ${questionIndex+1} of ${EXAMS[subject].length}`;
  $("answeredCount").textContent=`${selected.filter(v=>v!==null).length} answered`;
  $("progressBar").style.width=((questionIndex+1)/EXAMS[subject].length*100)+"%";
  $("questionText").textContent=q[0];
  $("options").innerHTML=q[1].map((option,i)=>`<label class="option ${selected[questionIndex]===i?"selected":""}"><input type="radio" name="answer" value="${i}" ${selected[questionIndex]===i?"checked":""}><span>${String.fromCharCode(65+i)}. ${option}</span></label>`).join("");
  $("options").querySelectorAll("input").forEach(input=>input.addEventListener("change",e=>{selected[questionIndex]=Number(e.target.value);renderQuestion()}));
  $("nextBtn").textContent=questionIndex===EXAMS[subject].length-1?"Finish & submit →":"Next question →";
  renderPalette();
}
function renderPalette(){$("palette").innerHTML=EXAMS[subject].map((_,i)=>`<button type="button" class="palette-btn ${i===questionIndex?"current":""} ${selected[i]!==null&&i!==questionIndex?"done":""}" data-q="${i}">${i+1}</button>`).join("");document.querySelectorAll(".palette-btn").forEach(b=>b.addEventListener("click",()=>{questionIndex=Number(b.dataset.q);renderQuestion()}))}
function nextQuestion(){if(questionIndex<EXAMS[subject].length-1){questionIndex++;renderQuestion()}else submitExam(false)}
function previousQuestion(){if(questionIndex>0){questionIndex--;renderQuestion()}}
function submitExam(auto=false){
  if(timer){clearInterval(timer);timer=null}
  const qs=EXAMS[subject];let correct=0;selected.forEach((answer,i)=>{if(answer===qs[i][2])correct++});
  const percent=Math.round(correct/qs.length*100);scores[subject]={percent,correct,total:qs.length,updated:new Date().toISOString()};saveScores();
  finalResult={correct,percent,category:resultCategory(percent)};
  hide("exam");show("result");
  $("score").textContent=correct*2;$("correct").textContent=correct;$("wrong").textContent=qs.length-correct;$("percentage").textContent=percent+"%";
  $("resultCategory").textContent=finalResult.category[0];$("resultCategory").className="result-category "+finalResult.category[1];
  $("resultMessage").textContent=auto?"Time expired. Your answers have been submitted automatically.":"Your score has been securely recorded and your dashboard has been updated.";
}
function returnToDashboard(){hide("result");show("dashboard");renderDashboard()}
function showProctorInfo(){show("modal")}
function closeModal(){hide("modal")}

document.addEventListener("DOMContentLoaded",()=>{
  $("loginButton").addEventListener("click",enterDashboard);
  $("nextBtn").addEventListener("click",nextQuestion);
  $("prevBtn").addEventListener("click",previousQuestion);
  $("submitBtn").addEventListener("click",()=>submitExam(false));
  $("returnDashboardBtn").addEventListener("click",returnToDashboard);
  $("proctorInfoBtn").addEventListener("click",showProctorInfo);
  $("closeModalBtn").addEventListener("click",closeModal);
  $("continueModalBtn").addEventListener("click",closeModal);
});

document.addEventListener("visibilitychange",()=>{if(document.hidden&&!$("exam").classList.contains("hidden"))console.warn("Demo proctoring event: tab visibility changed")});
