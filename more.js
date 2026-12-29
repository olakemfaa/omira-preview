// The detail behind the inner pages, and the three guides.
const I = {
  phone: '<path d="M22 16.900v3a2 2 0 0 1-2.200 2A19.800 19.800 0 0 1 2.100 4.200 2 2 0 0 1 4.100 2h3a2 2 0 0 1 2 1.700c.1 1 .4 1.900.7 2.800a2 2 0 0 1-.5 2.100L8.100 9.900a16 16 0 0 0 6 6l1.300-1.300a2 2 0 0 1 2.100-.4c.9.3 1.800.6 2.800.7a2 2 0 0 1 1.700 2z"/>'.replace(/(\.\d)00/g, '$1'),
  quote: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h5"/>',
  cal: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18M8.500 15.500l2.200 2.200 4.300-4.300"/>'.replace(/(\.\d)00/g, '$1'),
  money: '<rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M6 12v.01M18 12v.01"/>',
  list: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 9v12"/>',
  star: '<path d="M12 2.500l2.900 6 6.600.9-4.800 4.600 1.200 6.500L12 17.400l-5.900 3.100 1.200-6.500L2.500 9.400l6.600-.9z"/>'.replace(/(\.\d)00/g, '$1'),
  clock: '<circle cx="12" cy="12" r="9.500"/><path d="M12 6.500V12l3.500 2"/>'.replace(/(\.\d)00/g, '$1'),
  people: '<circle cx="9" cy="7.500" r="4"/><path d="M2 21v-1.500a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5V21M16.500 3.900a4 4 0 0 1 0 7.200M22 21v-1.500a5 5 0 0 0-3.600-4.800"/>'.replace(/(\.\d)00/g, '$1'),
};
export const ico = k => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[k]}</svg>`;

export const SKILLS = [
  ['phone', 'Calls and messages', 'Answers with your business name, gets the address and the date, and books the next step before hanging up.'],
  ['quote', 'Quotes', 'Works from your price sheet, checks the math twice, and follows up until it’s a yes or a no.'],
  ['cal', 'Scheduling', 'Groups jobs by area, confirms the day before, and tells everyone when something moves.'],
  ['money', 'Invoices', 'Sent the day the job is done. Reminders stay polite, and they stop the minute the money lands.'],
  ['list', 'Records', 'One customer, one row, spelled right, so you can find last spring’s quote in ten seconds.'],
  ['star', 'Reviews and social', 'Asks for the review while the customer is still happy, and drafts your reply to the tricky ones.'],
];
export const DAY = [
  ['9:00', 'Overnight messages answered, the urgent two first'], ['9:40', 'Yesterday’s invoices sent'], ['10:30', 'Three quotes out, two old ones followed up'], ['12:00', 'Calls answered, tomorrow’s visits confirmed'],
  ['2:00', 'One job moved, and everyone it affects told'], ['3:30', 'Four polite reminders on late payments'], ['4:30', 'Customer list brought up to date'], ['4:50', 'One text to you: what’s done, and what needs a yes'],
];
export const ASKS = [
  ['“A customer says our price is too high. What do you say?”', 'They ask what the customer is comparing it with. They don’t make up a discount.'],
  ['“I’ve sent you two jobs and both are urgent. Now what?”', 'They ask which one has a customer waiting, or tell you their order and why.'],
  ['“Tell me about a mistake you made at work.”', 'A real one, how they told their boss, and what they changed afterward.'],
  ['“What would you do in your first hour with us?”', 'Questions about how you like things done, not a list of software.'],
  ['“Read this email. What’s missing?”', 'Bring a real one from your inbox. It tells you more than a résumé.'],
];
export const RULES = [
  ['Goes out on its own', ['Appointment confirmations and reminders', 'Quotes straight from your price sheet', 'Invoices for finished jobs', 'Answers to the questions you get every week']],
  ['Waits for your yes', ['Discounts and refunds', 'A quote for anything unusual', 'A reply to an unhappy customer', 'Moving several jobs at once']],
  ['Stays with you', ['Setting your prices', 'Hiring and letting people go', 'Your bank account', 'The work your customers pay for']],
];
export const CALL = [
  ['We ask', ['What did you do last night after closing?', 'Which programs do you already use?', 'When does the phone ring the most?']],
  ['You ask', ['Who would I be working with?', 'What happens if it doesn’t work out?', 'Anything else. Nothing is off limits.']],
  ['You leave with', ['A list of jobs you could hand over', 'The hours they’d need each week', 'The monthly price for those hours']],
];
export const NEED = [['phone', 'Calls and messages', 5], ['quote', 'Quotes and follow-ups', 4], ['cal', 'Scheduling', 3], ['money', 'Invoices and reminders', 3], ['list', 'Records and data entry', 2], ['star', 'Reviews and social', 2]];
export const PLANS = [['Price an hour', '$3.75', '$4.75'], ['Hours a month', '160', '80 or more'], ['Hours a week', 'About 37', 'From about 18'], ['Monthly price', '$600', 'From $380'], ['A good fit when', 'The phone rings all day, or several jobs need doing at once', 'You need part of each day covered, or two or three jobs done well'], ['Watch out for', 'Under about 29 hours of work a week. Part-time costs less.', 'More than 126 hours a month. Full-time costs less by then.']];

// Guide blocks: string = opening, h = heading, p = paragraph, job = one handed-over job, say = words to copy, check = checklist, table, tool.
export const GUIDES = [
  { slug: 'tasks-to-hand-over', path: 'tasks-to-hand-to-a-virtual-assistant', art: 'list', h: '7 jobs to hand over first', d: 'In the order we’d let them go, with what to give your assistant for each one.', has: 'Job picker, message to copy, checklist', body: [
    'If you run a small business you probably do three jobs: the work you’re paid for, winning customers, and the admin that holds it together. The third is the easiest to hand over, as long as you do it in the right order.',
    { h: 'How to pick the first one', p: 'Start with a job that happens every week, follows the same steps each time, and won’t sink you if it’s done a little differently. Leave the once-a-year jobs alone. You’d spend longer explaining them than doing them.' },
    { tool: 'pick' },
    { job: ['phone', 'Calls and requests', 'It’s first because a missed call can’t be fixed later. The customer has already phoned someone else.', 'Your hours, your service area, and the five questions people always ask.', 'They find out what the caller needs and book a time. Prices still come from you in week one.'] },
    { job: ['quote', 'Quotes and follow-ups', 'A quote that goes out two days late is competing with one that arrived the same afternoon.', 'Your price sheet and three old quotes you were happy with.', 'They draft and you send. Once you’ve stopped changing anything, they send.'] },
    { job: ['cal', 'Scheduling', 'Moving one job can mean five messages. That’s why it eats an hour without you noticing.', 'Your calendar, who can cover for whom, and how far apart is too far.', 'They confirm tomorrow’s jobs every afternoon. Moves wait for your yes.'] },
    { job: ['money', 'Invoices and reminders', 'Asking for money is awkward when it’s your own name on the invoice. It’s easier for someone else.', 'Your invoice template and when each kind of job is due.', 'Invoices go out the day the job ends. A reminder goes at 3 days late, then at 10.'] },
    { job: ['people', 'Customer updates', 'Every “any update?” call is a message that didn’t get sent.', 'The three moments customers want to hear from you: booked, on the way, done.', 'Three short messages, written once and approved by you.'] },
    { job: ['star', 'Reviews', 'People mean to leave one. They forget by dinner.', 'Your review link, and how you like to sign off.', 'They ask the day after the job. Replies to anything under five stars come to you first.'] },
    { job: ['list', 'Records', 'Nobody notices a messy customer list until they need it.', 'Wherever your customers live now, even if it’s a notebook.', 'They clean up 20 customers a day until it’s done.'] },
    { say: ['The message that hands over a job', 'Hi, from Monday I’d like you to take over [the job]. I normally do it [when], and it takes me about [how long]. Here’s one I did last week that I was happy with: [link]. Go ahead without asking when [the normal case]. Check with me first if [the unusual case]. It’s done when [what finished looks like].'] },
    { check: ['Before you hand anything over', ['Do the job once while recording your screen and talking', 'Save two finished examples you were happy with', 'Write down what needs your yes', 'Give them their own login, not yours', 'Put a 10-minute check-in on Friday’s calendar']] },
    { h: 'What to keep', p: 'Your prices, your hiring, your bank account, and the customers who’d be hurt not to hear from you. Handing over the rest is what gives you time for those.' }] },
  { slug: 'what-admin-costs', path: 'what-admin-really-costs', art: 'clock', h: 'What is admin really costing you?', d: 'Put a yearly number on it with one week, a pen and the calculator below.', has: 'Calculator, one-week log, checklist', body: [
    'Admin feels small because it comes in small pieces: a call here, an invoice there. It never arrives as a bill, so most owners have no idea what it adds up to.',
    { h: 'Step 1: Write down one week', p: 'Keep a sheet of paper by the phone. Each time you do something a customer isn’t paying for, write when you started, when you stopped and what it was. Don’t round down. The four-minute calls are the ones you’d forget.' },
    { table: ['What a page of the log looks like', ['When', 'What', 'Minutes'], [['Tue 7:40 AM', 'Texted crew about the new door code', '10'], ['Tue 12:15 PM', 'Called back a quote request, no answer', '5'], ['Tue 5:50 PM', 'Wrote two quotes', '45'], ['Tue 9:20 PM', 'Found out who hasn’t paid', '35'], ['One day', '', '95']], 'An example, not a real customer. At 95 minutes a day, five days a week, that’s almost 8 hours.'] },
    { h: 'Step 2: Decide what your hour is worth', p: 'Take a normal job. Divide what you charge by the hours it takes, then take off materials and crew pay. If a $400 job costs you $160 and takes four hours, your hour is worth $60.' },
    { h: 'Step 3: Add the calls that got away', p: 'Look at last week’s missed calls. Take away spam and people you reached later. What’s left may have been customers. You won’t know how many would have booked, so guess low.' },
    { tool: 'admin' },
    { h: 'Step 4: Be fair about it', p: 'You only gain that money if you fill the hours with paid work, or if having the evening back is worth it to you. If you’re short of customers and have time to spare, help with admin isn’t what you need first. Finding customers is.' },
    { check: ['This week', ['Put a sheet of paper by the phone', 'Log every call, quote, invoice and schedule change', 'Count Friday’s missed calls', 'Put your numbers in the calculator', 'Circle the two jobs that took the longest']] }] },
  { slug: 'assistant-or-employee', path: 'virtual-assistant-vs-in-house-hire', art: 'people', h: 'An assistant, or an employee?', d: 'What each one really costs and involves, including when we’re the wrong choice.', has: 'Five-question check, cost table, interview script', body: [
    'When the admin gets to be too much, most owners start writing a job ad. Before you post it, spend five minutes on whether the job needs a person in the building, or just needs a person.',
    { tool: 'fit' },
    { h: 'The cost, side by side', p: 'These figures are for 160 hours a month. The employee’s wage is the U.S. median for administrative assistants, $23.23 an hour (Bureau of Labor Statistics, May 2025).' },
    { table: ['One year of help', ['', 'Employee', 'Omira assistant'], [['Pay', '$44,602', '$7,200'], ['Payroll tax, 7.65%', '$3,412', 'None'], ['Job ads and interviews', 'Your time and ad costs', 'Included'], ['Desk and laptop', 'You buy them', 'None to buy'], ['Benefits and days off', 'Depends on what you offer', 'None to pay'], ['A year, at least', '$48,014', '$7,200']], 'Pay is 1,920 hours: $23.23 or $3.75 an hour.'] },
    { h: 'Hire an employee when', p: 'Someone has to open the door, sign for deliveries, handle stock or stand at a counter. Or when the job needs a U.S. license, or a person who’ll manage your crew on site. We’d tell you the same on a call.' },
    { h: 'Choose an assistant when', p: 'The work happens on a phone or a laptop, and you’d struggle to fill 40 hours a week with it. Hours can go up or down month to month, which is hard to do with somebody’s job.' },
    { h: 'What owners worry about', p: 'Usually three things: the accent on the phone, the time difference, and trust. So test them. Have the person call you and pretend you’re a customer. Agree the hours in your own time zone. Start with one login, and add the next when you’re ready.' },
    { say: ['Four questions for either interview', 'A customer says our price is too high. What do you say?\nI’ve sent you two urgent jobs. What do you do first?\nTell me about a mistake you made at work and how you told your boss.\nHere’s a real email from last week. What’s missing from it?'] },
    { check: ['Before you decide', ['List the jobs, with the hours each one takes', 'Mark the ones that have to happen in the building', 'Add up what’s left', 'Under about 126 hours a month, price part-time help first', 'Interview at least two people']] }] },
];
