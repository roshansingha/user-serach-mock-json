import { writeFileSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const firstNames = [
  'James', 'Mary', 'John', 'Patricia', 'Robert', 'Jennifer', 'Michael', 'Linda',
  'William', 'Barbara', 'David', 'Elizabeth', 'Richard', 'Susan', 'Joseph', 'Jessica',
  'Thomas', 'Sarah', 'Charles', 'Karen', 'Christopher', 'Nancy', 'Daniel', 'Lisa',
  'Matthew', 'Betty', 'Anthony', 'Margaret', 'Mark', 'Sandra', 'Donald', 'Ashley',
  'Steven', 'Kimberly', 'Paul', 'Emily', 'Andrew', 'Donna', 'Joshua', 'Michelle',
  'Kenneth', 'Dorothy', 'Kevin', 'Carol', 'Brian', 'Amanda', 'George', 'Melissa',
  'Edward', 'Deborah', 'Ronald', 'Stephanie', 'Timothy', 'Rebecca', 'Jason', 'Sharon',
  'Jeffrey', 'Laura', 'Ryan', 'Cynthia', 'Jacob', 'Kathleen', 'Gary', 'Amy',
  'Nicholas', 'Shirley', 'Eric', 'Angela', 'Jonathan', 'Helen', 'Stephen', 'Anna',
  'Larry', 'Brenda', 'Justin', 'Pamela', 'Scott', 'Nicole', 'Brandon', 'Emma',
  'Benjamin', 'Samantha', 'Samuel', 'Katherine', 'Raymond', 'Christine', 'Gregory', 'Debra',
  'Alexander', 'Rachel', 'Patrick', 'Catherine', 'Frank', 'Carolyn', 'Jack', 'Janet',
  'Dennis', 'Ruth', 'Jerry', 'Maria', 'Tyler', 'Heather', 'Aaron', 'Diane',
  'Jose', 'Virginia', 'Adam', 'Julie', 'Henry', 'Joyce', 'Nathan', 'Victoria',
  'Douglas', 'Olivia', 'Zachary', 'Kelly', 'Peter', 'Christina', 'Kyle', 'Lauren'
];

const lastNames = [
  'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis',
  'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas',
  'Taylor', 'Moore', 'Jackson', 'Martin', 'Lee', 'Perez', 'Thompson', 'White',
  'Harris', 'Sanchez', 'Clark', 'Ramirez', 'Lewis', 'Robinson', 'Walker', 'Young',
  'Allen', 'King', 'Wright', 'Scott', 'Torres', 'Nguyen', 'Hill', 'Flores',
  'Green', 'Adams', 'Nelson', 'Baker', 'Hall', 'Rivera', 'Campbell', 'Mitchell',
  'Carter', 'Roberts', 'Gomez', 'Phillips', 'Evans', 'Turner', 'Diaz', 'Parker',
  'Cruz', 'Edwards', 'Collins', 'Reyes', 'Stewart', 'Morris', 'Morales', 'Murphy',
  'Cook', 'Rogers', 'Gutierrez', 'Ortiz', 'Morgan', 'Cooper', 'Peterson', 'Bailey',
  'Reed', 'Kelly', 'Howard', 'Ramos', 'Kim', 'Cox', 'Ward', 'Richardson',
  'Watson', 'Brooks', 'Chavez', 'Wood', 'James', 'Bennett', 'Gray', 'Mendoza',
  'Ruiz', 'Hughes', 'Price', 'Alvarez', 'Castillo', 'Sanders', 'Patel', 'Myers',
  'Long', 'Ross', 'Foster', 'Jimenez', 'Powell', 'Jenkins', 'Perry', 'Russell'
];

const streets = [
  'Main Street', 'Oak Avenue', 'Maple Drive', 'Cedar Lane', 'Pine Road',
  'Elm Street', 'Washington Boulevard', 'Lake View Drive', 'Park Avenue', 'Hill Street',
  'Forest Road', 'River Drive', 'Sunset Boulevard', 'Broadway', 'Church Street',
  'School Street', 'Spring Street', 'Valley Road', 'Highland Avenue', 'Meadow Lane',
  'Garden Street', 'Willow Way', 'Birch Street', 'Chestnut Avenue', 'Walnut Street',
  'Cherry Lane', 'Dogwood Drive', 'Hickory Road', 'Sycamore Street', 'Poplar Avenue'
];

const cities = [
  'Springfield', 'Franklin', 'Clinton', 'Madison', 'Georgetown',
  'Salem', 'Fairview', 'Bristol', 'Arlington', 'Manchester',
  'Oxford', 'Ashland', 'Burlington', 'Lexington', 'Greenville',
  'Riverside', 'Clayton', 'Hudson', 'Milton', 'Newport',
  'Oakland', 'Jackson', 'Lincoln', 'Kingston', 'Marion'
];

const states = [
  'AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'FL', 'GA',
  'HI', 'ID', 'IL', 'IN', 'IA', 'KS', 'KY', 'LA', 'ME', 'MD',
  'MA', 'MI', 'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NH', 'NJ',
  'NM', 'NY', 'NC', 'ND', 'OH', 'OK', 'OR', 'PA', 'RI', 'SC',
  'SD', 'TN', 'TX', 'UT', 'VT', 'VA', 'WA', 'WV', 'WI', 'WY'
];

const itemsList = [
  'Laptop', 'Phone', 'Tablet', 'Monitor', 'Keyboard', 'Mouse', 'Headphones',
  'Camera', 'Printer', 'Scanner', 'Router', 'Modem', 'Speaker', 'Microphone',
  'Webcam', 'Charger', 'Cable', 'Adapter', 'Battery', 'Case', 'Stand',
  'Desk', 'Chair', 'Lamp', 'Book', 'Notebook', 'Pen', 'Pencil', 'Eraser',
  'Stapler', 'Scissors', 'Tape', 'Glue', 'Folder', 'Binder', 'Paper',
  'Envelope', 'Stamp', 'Calculator', 'Clock', 'Calendar', 'Whiteboard', 'Marker'
];

function randomElement(array) {
  return array[Math.floor(Math.random() * array.length)];
}

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generatePincode() {
  return String(randomInt(10000, 99999));
}

function generateItems() {
  const count = randomInt(2, 6);
  const items = [];
  for (let i = 0; i < count; i++) {
    items.push(randomElement(itemsList));
  }
  return items;
}

function generateAddress() {
  const streetNumber = randomInt(100, 9999);
  const street = randomElement(streets);
  const aptSuite = Math.random() > 0.5 ? `, Apt ${randomInt(1, 999)}` : '';
  const city = randomElement(cities);
  const state = randomElement(states);
  
  return `${streetNumber} ${street}${aptSuite}, ${city}, ${state}`;
}

function generateUser(index) {
  const firstName = randomElement(firstNames);
  const lastName = randomElement(lastNames);
  const id = `BB_${randomInt(10000000, 99999999)}${String(index).padStart(3, '0')}`;
  
  return {
    id,
    name: `${firstName} ${lastName}`,
    items: generateItems(),
    address: generateAddress(),
    pincode: generatePincode()
  };
}

function generateUsers(count) {
  const users = [];
  const usedIds = new Set();
  
  for (let i = 0; i < count; i++) {
    let user = generateUser(i);
    
    // Ensure unique IDs
    while (usedIds.has(user.id)) {
      user = generateUser(i);
    }
    
    usedIds.add(user.id);
    users.push(user);
  }
  
  return users;
}

// Generate 1500 users for robust testing
const users = generateUsers(1500);

const db = {
  users
};

// Create data directory if it doesn't exist
const dataDir = join(__dirname, '..', 'data');
try {
  mkdirSync(dataDir, { recursive: true });
} catch (err) {
  // Directory already exists
}

// Write to file
const outputPath = join(dataDir, 'db.json');
writeFileSync(outputPath, JSON.stringify(db, null, 2));

console.log(`✅ Generated ${users.length} users`);
console.log(`📁 Data written to: ${outputPath}`);
console.log(`📊 Sample user:`, users[0]);

