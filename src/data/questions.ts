export type Question = {
id: string;
question: string;
options: string[];
correctIndex: number;
};


const raw: Question[] = [
{ id: 'q1', question: 'What is the capital of Thailand?', options: ['Bangkok','Chiang Mai','Phuket','Pattaya'], correctIndex: 0 },
{ id: 'q2', question: 'Which planet is known as the Red Planet?', options: ['Earth','Venus','Mars','Jupiter'], correctIndex: 2 },
{ id: 'q3', question: 'What is 5 x 6?', options: ['11','30','56','20'], correctIndex: 1 },
{ id: 'q4', question: 'Which animal is a mammal?', options: ['Crocodile','Frog','Whale','Turtle'], correctIndex: 2 },
{ id: 'q5', question: 'Which language is primarily used for iOS apps?', options: ['Kotlin','Swift','JavaScript','C#'], correctIndex: 1 },
{ id: 'q6', question: 'Water freezes at what °C?', options: ['100','0','-10','50'], correctIndex: 1 },
{ id: 'q7', question: 'What color do you get by mixing red and blue?', options: ['Green','Purple','Orange','Brown'], correctIndex: 1 },
{ id: 'q8', question: 'Which gas do plants take in?', options: ['Oxygen','Carbon Dioxide','Nitrogen','Hydrogen'], correctIndex: 1 },
{ id: 'q9', question: 'Which is the largest ocean?', options: ['Atlantic','Indian','Pacific','Arctic'], correctIndex: 2 },
{ id: 'q10', question: 'How many continents are there?', options: ['5','6','7','8'], correctIndex: 2 },
{ id: 'q11', question: 'Who wrote Hamlet?', options: ['Dickens','Shakespeare','Homer','Austen'], correctIndex: 1 },
{ id: 'q12', question: 'Which is a prime number?', options: ['8','9','11','12'], correctIndex: 2 },
{ id: 'q13', question: 'Light travels fastest in?', options: ['Air','Vacuum','Water','Glass'], correctIndex: 1 },
{ id: 'q14', question: 'Which device measures temperature?', options: ['Barometer','Thermometer','Hygrometer','Altimeter'], correctIndex: 1 },
{ id: 'q15', question: 'Which is not a programming language?', options: ['Python','HTML','Java','C++'], correctIndex: 1 },
{ id: 'q16', question: 'The currency of Japan?', options: ['Yen','Won','Dollar','Euro'], correctIndex: 0 },
{ id: 'q17', question: 'Which organ pumps blood?', options: ['Liver','Lungs','Heart','Kidney'], correctIndex: 2 },
{ id: 'q18', question: 'Which season comes after spring?', options: ['Winter','Autumn','Summer','Monsoon'], correctIndex: 2 },
{ id: 'q19', question: 'What is H2O?', options: ['Salt','Water','Oxygen','Hydrogen'], correctIndex: 1 },
{ id: 'q20', question: 'Which is a web framework?', options: ['React','Photoshop','Excel','Word'], correctIndex: 0 },
{ id: 'q21', question: 'Who painted the Mona Lisa?', options: ['Van Gogh','Picasso','Da Vinci','Rembrandt'], correctIndex: 2 },
{ id: 'q22', question: 'Speed of light approx?', options: ['300,000 km/s','30,000 km/s','3,000 km/s','300 km/s'], correctIndex: 0 },
{ id: 'q23', question: 'Which metal is liquid at room temp?', options: ['Mercury','Iron','Aluminium','Gold'], correctIndex: 0 },
{ id: 'q24', question: 'Which is the smallest prime?', options: ['1','2','3','5'], correctIndex: 1 },
{ id: 'q25', question: 'What do bees produce?', options: ['Milk','Honey','Silk','Wax'], correctIndex: 1 },
{ id: 'q26', question: 'Which planet has rings?', options: ['Mars','Saturn','Venus','Mercury'], correctIndex: 1 },
{ id: 'q27', question: 'HTML stands for?', options: ['Hyperlinks and Text Markup Language','Home Tool Markup Language','HyperText Markup Language','Hyperlinking Text Markup Language'], correctIndex: 2 },
{ id: 'q28', question: 'Which is a citrus fruit?', options: ['Banana','Apple','Orange','Grape'], correctIndex: 2 },
{ id: 'q29', question: 'Basic unit of life?', options: ['Atom','Molecule','Cell','Organ'], correctIndex: 2 },
{ id: 'q30', question: 'Which is used for styling web pages?', options: ['JavaScript','HTML','CSS','SQL'], correctIndex: 2 }
];


export default raw;