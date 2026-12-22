import type { Situation } from '@/types';
import { getCategory } from '@/data/categories';

const baseSituations: Situation[] = [
  // ── Travel emergencies ──────────────────────────────────────────────
  {
    id: 'lost-passport-abroad',
    categoryId: 'travel',
    title: 'Lost or stolen passport abroad',
    blurb: 'You are in another country and the document that proves who you are is gone.',
    keywords: ['passport', 'stolen', 'abroad', 'embassy', 'consulate', 'travel', 'documents', 'identity'],
    urgentNote:
      'If your passport was stolen along with other IDs, report it to local police right away - a formal report is usually required before an embassy can issue a replacement.',
    questions: [
      { id: 'when', label: 'When do you fly home?', type: 'choice', options: ['Within 48 hours', 'Within a week', 'More than a week', 'No flight booked yet'] },
      { id: 'police', label: 'Have you filed a police report?', type: 'yesno' },
      { id: 'copies', label: 'Do you have a photocopy or photo of your passport?', type: 'yesno' },
    ],
    plan: {
      now: [
        'Retrace your last few stops and check with lost-and-found offices or hotel reception.',
        'File a police report if you believe it was stolen - most embassies require it.',
        'Check your other valuables: if your wallet was taken too, freeze your cards next.',
      ],
      next: [
        'Contact your country\u2019s nearest embassy or consulate and book an emergency appointment.',
        'Gather what you have: a passport photo or photocopy, another form of ID, the police report.',
        'Ask your airline about travelling on an emergency travel document - rules differ per carrier.',
      ],
      later: [
        'Replace the passport properly once you are home.',
        'Store digital copies of key documents somewhere cloud-based before your next trip.',
        'Consider a travel document holder and a separate backup card for future travel.',
      ],
    },
  },
  {
    id: 'missed-flight',
    categoryId: 'travel',
    title: 'Missed a flight',
    blurb: 'The gate closed without you, and the rest of your trip now hangs in the air.',
    keywords: ['flight', 'missed', 'airport', 'airline', 'delay', 'gate', 'rebooking', 'layover'],
    questions: [
      { id: 'reason', label: 'Why did you miss it?', type: 'choice', options: ['Traffic or transport delay', 'Arrived too late at the airport', 'Earlier connecting flight was late', 'Wrong date or time on my ticket'] },
      { id: 'ticket', label: 'What kind of ticket is it?', type: 'choice', options: ['Flexible / refundable', 'Standard economy', 'Basic economy (strictest)'] },
      { id: 'insurance', label: 'Do you have travel insurance?', type: 'yesno' },
    ],
    plan: {
      now: [
        'Go to the airline desk immediately - the "flat tire rule" sometimes rebooks you free within two hours of departure.',
        'Do not buy a brand-new ticket yet; ask what rebooking fees apply first.',
        'If you checked a bag, tell staff so it can be pulled or rerouted.',
      ],
      next: [
        'Compare the rebooking quote against a new one-way fare before paying anything.',
        'If a delay caused this and you are in the EU/UK, ask about your compensation rights under passenger rules.',
        'Message whoever is waiting for you at the destination so plans can shift.',
      ],
      later: [
        'If insurance covers missed departures, file the claim with boarding passes and receipts.',
        'For next time: set two alarms and aim to arrive three hours before international flights.',
      ],
    },
  },
  {
    id: 'stranded-no-money',
    categoryId: 'travel',
    title: 'Stranded somewhere with no money',
    blurb: 'You are away from home, your funds are gone, and you need a way back.',
    keywords: ['stranded', 'no money', 'stuck', 'cash', 'abroad', 'broke', 'emergency funds', 'help'],
    urgentNote:
      'If you have nowhere safe to sleep tonight, contact your country\u2019s embassy or consulate - many can help with emergency shelter and onward travel arrangements.',
    questions: [
      { id: 'cards', label: 'Do any of your cards still work?', type: 'yesno' },
      { id: 'people', label: 'Is there someone who could send you money?', type: 'yesno' },
      { id: 'tonight', label: 'Do you have a safe place to sleep tonight?', type: 'yesno' },
    ],
    plan: {
      now: [
        'Call or message family or a close friend - most people would rather be asked than have you struggle alone.',
        'If nobody can help right away, your embassy or consulate is the official backstop for citizens abroad.',
        'Sort tonight\u2019s accommodation before anything else; everything else is solvable tomorrow.',
      ],
      next: [
        'Set up a money transfer with whoever agreed to help - services like Western Union work with cash pickup.',
        'If cards were lost or stolen, freeze them through your banking app first.',
        'Tell your accommodation or transport provider honestly what happened; some will wait or waive fees.',
      ],
      later: [
        'Pay back whoever helped you, first thing - it keeps the relationship healthy.',
        'Build a small emergency fund and hide a backup card or cash note for future trips.',
      ],
    },
  },
  {
    id: 'hotel-booking-failed',
    categoryId: 'travel',
    title: 'Arrived and your hotel booking does not exist',
    blurb: 'Late at night in a new city, and the room you paid for is not there.',
    keywords: ['hotel', 'booking', 'accommodation', 'room', 'reservation', 'refunded', 'travel', 'no room'],
    questions: [
      { id: 'proof', label: 'Do you have a booking confirmation email?', type: 'yesno' },
      { id: 'paid', label: 'Have you already paid?', type: 'yesno' },
      { id: 'time', label: 'What time is it locally?', type: 'choice', options: ['Daytime', 'Evening', 'Middle of the night'] },
    ],
    plan: {
      now: [
        'Show the confirmation email to reception - the reservation may be under a different name or spelling.',
        'If they cannot find it, ask the hotel to help you find nearby availability; many will call competitors.',
        'In the peak of night with nowhere to go, prioritise a safe, well-lit place over the cheapest one.',
      ],
      next: [
        'Dispute the charge with the booking platform - screenshot everything first.',
        'Leave an honest review documenting exactly what happened.',
        'If you had to book a more expensive room, keep receipts; you may recover the difference.',
      ],
      later: [
        'Book through platforms with guaranteed confirmations, and save the confirmation offline too.',
        'Call the hotel to confirm a day before arrival on future trips.',
      ],
    },
  },
  {
    id: 'transport-strike',
    categoryId: 'travel',
    title: 'Strikes or cancellations left you stuck mid-trip',
    blurb: 'Trains stopped, flights grounded, and you are not the only one scrambling.',
    keywords: ['strike', 'cancelled', 'cancellation', 'train', 'public transport', 'buses', 'stuck', 'disruption'],
    questions: [
      { id: 'distance', label: 'How far is the remaining journey?', type: 'choice', options: ['Walkable', 'Within the same country', 'Cross-border', 'Cross-continent'] },
      { id: 'deadline', label: 'Is there a fixed deadline you must make?', type: 'yesno' },
      { id: 'alternatives', label: 'Have you checked other operators?', type: 'yesno' },
    ],
    plan: {
      now: [
        'Check alternative operators running the same route - during strikes one company\u2019s stoppage rarely affects all of them.',
        'If the gap is short, look at car rental, carpooling apps, or local buses before panicking.',
        'If your ticket was cancelled (not just you choosing not to travel), you are usually entitled to a refund or rerouting.',
      ],
      next: [
        'Book the best available option rather than waiting for prices to fall - they rise during disruptions.',
        'Notify anyone affected by your changed arrival: work, hosts, hotel.',
        'Keep every receipt if the disruption was the operator\u2019s fault; claims are often possible.',
      ],
      later: [
        'Build buffer time into future trips around known strike-prone dates.',
        'Learn your operator\u2019s compensation policy before you need it.',
      ],
    },
  },

  // ── Lost belongings and documents ───────────────────────────────────
  {
    id: 'lost-wallet',
    categoryId: 'belongings',
    title: 'Lost wallet or purse',
    blurb: 'Cards, cash, ID - everything in one small thing, and it is gone.',
    keywords: ['wallet', 'purse', 'cards', 'cash', 'lost', 'stolen', 'identity', 'bank cards'],
    urgentNote:
      'If you believe it was stolen rather than misplaced, freeze your cards and report the theft to the police - stolen identities can be misused quickly.',
    questions: [
      { id: 'lastseen', label: 'Do you remember where you last had it?', type: 'yesno' },
      { id: 'frozen', label: 'Have you frozen your bank cards yet?', type: 'yesno' },
      { id: 'id', label: 'Was any government ID inside?', type: 'yesno' },
    ],
    plan: {
      now: [
        'Freeze every card through your banking apps - frozen cards can be unfrozen if the wallet turns up.',
        'Retrace your steps and call the places you visited; honest strangers and lost-and-found desks are common.',
        'If it was stolen, file a police report for the paper trail.',
      ],
      next: [
        'Order replacements: bank cards, transit pass, any ID that was inside.',
        'Check your bank statements for charges you do not recognise.',
        'If your driving licence or national ID was inside, replace it promptly - it is a key document for identity theft.',
      ],
      later: [
        'Carry less: only the cards you actually use day to day.',
        'Photograph the front and back of every card in your wallet so replacements are quick next time.',
      ],
    },
  },
  {
    id: 'lost-phone',
    categoryId: 'belongings',
    title: 'Lost or stolen phone',
    blurb: 'Your maps, messages, money and photos are all in one missing device.',
    keywords: ['phone', 'mobile', 'smartphone', 'stolen', 'lost device', 'find my', 'sim', 'two-factor'],
    urgentNote:
      'If your phone was stolen, mark it as lost remotely and wipe it if needed - but never try to retrieve a stolen phone by confronting the thief.',
    questions: [
      { id: 'tracking', label: 'Do you have find-my-device enabled?', type: 'yesno' },
      { id: 'lock', label: 'Is the phone locked with a PIN or biometrics?', type: 'yesno' },
      { id: 'banking', label: 'Is your banking app on the phone?', type: 'yesno' },
    ],
    plan: {
      now: [
        'Use Find My (iPhone) or Find My Device (Android) from another device to locate, lock, or erase it.',
        'Contact your mobile carrier to suspend the SIM so it cannot receive your verification codes.',
        'If it might be somewhere you visited, check lost-and-found before assuming the worst.',
      ],
      next: [
        'Change the passwords of accounts that were logged in, starting with email and banking.',
        'Order a replacement SIM - your number matters more than the hardware.',
        'If stolen, report it to the police with the IMEI number (your carrier has it).',
      ],
      later: [
        'Set up find-my-device and a strong screen lock on the replacement immediately.',
        'Keep two-factor codes out of SMS where possible; use an app that lives on more than one device.',
        'Back up your photos automatically so a lost phone is a cost, not a loss of memories.',
      ],
    },
  },
  {
    id: 'lost-documents-home',
    categoryId: 'belongings',
    title: 'Lost important documents at home',
    blurb: 'Birth certificate, deed, contract - filed so well even you cannot find it.',
    keywords: ['documents', 'paperwork', 'birth certificate', 'deed', 'contract', 'filed', 'missing papers'],
    questions: [
      { id: 'digital', label: 'Do you have a digital copy?', type: 'yesno' },
      { id: 'needed', label: 'Do you need it urgently for something specific?', type: 'yesno' },
      { id: 'moved', label: 'Have you moved house in the last year?', type: 'yesno' },
    ],
    plan: {
      now: [
        'Check the "safe place" you chose last time - write down wherever that was so the system becomes reliable.',
        'Look inside books, folders, and the newest pile of unsorted mail before concluding it is lost.',
        'Ask other household members; documents often migrate to other people\u2019s piles.',
      ],
      next: [
        'If it is truly gone, request a replacement from the issuing authority - most processes are straightforward online.',
        'For anything time-critical (a closing, an appointment), call and explain; authorities deal with this weekly.',
      ],
      later: [
        'Create one fixed home for important documents, and scan everything into a secure cloud folder.',
      ],
    },
  },
  {
    id: 'bag-stolen',
    categoryId: 'belongings',
    title: 'Bag or laptop bag stolen',
    blurb: 'The whole kit - laptop, notebook, keys, chargers - taken in one go.',
    keywords: ['bag', 'backpack', 'laptop', 'stolen', 'theft', 'keys', 'insurance', 'police report'],
    urgentNote:
      'If your bag contained your house keys and ID with your address, treat your home as potentially accessible: change the locks or arrange for someone to stay alert.',
    questions: [
      { id: 'where', label: 'Where was it taken?', type: 'choice', options: ['Public transport', 'Street or public place', 'Car', 'Home or hotel'] },
      { id: 'keys', label: 'Were your house keys inside?', type: 'yesno' },
      { id: 'devices', label: 'Were there devices inside?', type: 'yesno' },
    ],
    plan: {
      now: [
        'File a police report - it is required for insurance claims and helps if the bag is recovered.',
        'If house keys were inside and your address is discoverable, arrange to change the locks today.',
        'Remotely lock or wipe any laptops or tablets that were inside.',
      ],
      next: [
        'Contact your insurer - many home or renters policies cover bag theft away from home too.',
        'Change passwords for anything the devices could access.',
        'Replace essential items in priority order: keys, wallet contents, then the work equipment.',
      ],
      later: [
        'Keep keys and identity documents in separate pockets or bags when commuting.',
        'Enable full-disk encryption and remote wipe on every portable device you own.',
      ],
    },
  },
  {
    id: 'lost-luggage',
    categoryId: 'belongings',
    title: 'Airline lost your luggage',
    blurb: 'The carousel has stopped, the bags have gone, and yours is not among them.',
    keywords: ['luggage', 'suitcase', 'baggage', 'airline', 'lost bag', 'claim', 'essentials', 'airport'],
    questions: [
      { id: 'tag', label: 'Do you still have your baggage tag?', type: 'yesno' },
      { id: 'days', label: 'How long has it been missing?', type: 'choice', options: ['Just now at the airport', '24 hours or less', 'Several days'] },
      { id: 'meds', label: 'Are essential medications in the bag?', type: 'yesno' },
    ],
    plan: {
      now: [
        'Go to the airline\u2019s baggage desk before leaving the hall - file a Property Irregularity Report and keep the reference number.',
        'Ask about an essentials kit or reimbursement for immediate needs; many airlines provide this for the first day or two.',
        'If medication was inside, get a pharmacy or doctor to help with an emergency supply.',
      ],
      next: [
        'Track the bag using the reference; most delayed bags arrive within 48 hours.',
        'Keep receipts for essentials you buy - you can claim reasonable costs back.',
        'If it is declared lost, file a formal compensation claim with a list of contents and their values.',
      ],
      later: [
        'Photograph your packed suitcase before flying; it makes claims far easier.',
        'Carry medication, valuables, and one change of clothes in your hand luggage.',
      ],
    },
  },

  // ── Digital emergencies ─────────────────────────────────────────────
  {
    id: 'hacked-email',
    categoryId: 'digital',
    title: 'Email account hacked',
    blurb: 'Someone else is inside the account that controls the password resets for everything else.',
    keywords: ['email', 'hacked', 'account', 'password', 'security', 'breach', 'compromised', 'phishing'],
    urgentNote:
      'If your email was hacked and you use it for banking, contact your bank\u2019s fraud line as well - intercepted statements or reset emails can precede account fraud.',
    questions: [
      { id: 'access', label: 'Can you still log in?', type: 'yesno' },
      { id: 'mfa', label: 'Is two-factor authentication on?', type: 'yesno' },
      { id: 'spread', label: 'Did you receive alerts about logins you did not make?', type: 'yesno' },
    ],
    plan: {
      now: [
        'If you can still log in, change the password immediately from a device you trust.',
        'If you are locked out, use the provider\u2019s account recovery flow right away - speed matters.',
        'Check the account\u2019s recovery email, phone number, and connected devices for changes the attacker made.',
      ],
      next: [
        'Turn on two-factor authentication once you are back in control.',
        'Review sent messages and filters - attackers often set up auto-forwarding or hiding rules.',
        'Tell contacts not to trust links or money requests they received from you recently.',
      ],
      later: [
        'Audit which accounts use this email for recovery, and consider a separate recovery email.',
        'Use a password manager so every account has a unique password.',
      ],
    },
  },
  {
    id: 'ransomware-files',
    categoryId: 'digital',
    title: 'Files locked or hit by ransomware',
    blurb: 'Your documents and photos are encrypted, and a scary message demands payment.',
    keywords: ['ransomware', 'encrypted', 'locked files', 'virus', 'malware', 'backup', 'computer', 'blackmail'],
    urgentNote:
      'Do not pay and do not click anything in the ransom message. If the device holds work data, inform your employer\u2019s IT team immediately - this can spread across networks.',
    questions: [
      { id: 'backup', label: 'Do you have backups somewhere else?', type: 'yesno' },
      { id: 'device', label: 'Which device is affected?', type: 'choice', options: ['Personal computer', 'Work computer', 'Phone or tablet', 'External drive or cloud folder'] },
      { id: 'network', label: 'Is it connected to a shared home or office network?', type: 'yesno' },
    ],
    plan: {
      now: [
        'Disconnect the device from Wi-Fi and unplug any network cable - stop it spreading.',
        'Do not pay, delete, or negotiate through the ransom message.',
        'Take a photo of the ransom note for reporting purposes.',
      ],
      next: [
        'Report it: in many countries a national cybercrime centre or police unit handles ransomware reports.',
        'If you have clean backups, professionally wipe or reset the device and restore from backup.',
        'If it was a work device, follow your employer\u2019s incident process before doing anything else.',
      ],
      later: [
        'Set up automatic backups to an external drive or cloud service that keeps version history.',
        'Keep your operating system and browser updated; most ransomware arrives through known holes.',
      ],
    },
  },
  {
    id: 'account-locked-out',
    categoryId: 'digital',
    title: 'Locked out of your own account',
    blurb: 'Wrong password, lost phone, expired codes - and the account is on the other side of the wall.',
    keywords: ['locked out', 'password', 'recovery', 'two-factor', '2fa', 'login', 'access', 'account'],
    questions: [
      { id: 'reason', label: 'Why are you locked out?', type: 'choice', options: ['Forgot password', 'Lost the phone with 2FA codes', 'Account suspended', 'Hacked and password changed'] },
      { id: 'recovery', label: 'Do you have recovery codes or a backup method?', type: 'yesno' },
      { id: 'value', label: 'How much depends on this account?', type: 'choice', options: ['It is critical (bank, email, work)', 'Important but not critical', 'Low stakes'] },
    ],
    plan: {
      now: [
        'Use the platform\u2019s official recovery flow - third-party "recovery services" are usually scams.',
        'Try your backup 2FA codes if you saved them when first setting up two-factor.',
        'Check whether you are logged in on any other device where you can update security settings.',
      ],
      next: [
        'If recovery fails, use the provider\u2019s support or identity-verification process - expect it to take days, not minutes.',
        'For a suspended account, look for an appeal form rather than creating duplicate accounts.',
      ],
      later: [
        'Store backup 2FA codes somewhere safe and physical, not just on your phone.',
        'Add a recovery email and phone number to critical accounts.',
      ],
    },
  },
  {
    id: 'device-failure',
    categoryId: 'digital',
    title: 'Laptop or phone died right before a deadline',
    blurb: 'The device will not turn on, and the thing you need from it cannot wait.',
    keywords: ['laptop', 'device', 'broken', 'won\u2019t turn on', 'crashed', 'repair', 'backup', 'deadline'],
    questions: [
      { id: 'power', label: 'Have you tried a different charger and cable?', type: 'yesno' },
      { id: 'backup', label: 'Is your work backed up elsewhere?', type: 'yesno' },
      { id: 'borrow', label: 'Could you borrow a device today?', type: 'yesno' },
    ],
    plan: {
      now: [
        'Try a different charger and outlet - a surprising number of "dead" devices are just cable failures.',
        'For laptops, try a hard reset: hold the power button for 15–30 seconds while unplugged.',
        'If it is a phone and it has been exposed to cold or heat, let it reach room temperature first.',
      ],
      next: [
        'If the data matters more than the device, a repair shop can often recover the drive before attempting fixes.',
        'Borrow or rent a device for the deadline rather than rushing a purchase you have not researched.',
        'Tell the person waiting for your work what happened; a clear message buys goodwill and time.',
      ],
      later: [
        'Enable automatic cloud backups so hardware failure costs money, not memories or work.',
        'Keep a charger at home, one at work, and one in your bag.',
      ],
    },
  },
  {
    id: 'online-scam',
    categoryId: 'digital',
    title: 'You realised you were scammed online',
    blurb: 'You paid someone or shared details, and the warning signs are only now adding up.',
    keywords: ['scam', 'fraud', 'phishing', 'money', 'payment', 'fraudster', 'credit card', 'report fraud'],
    urgentNote:
      'If money left your account, call your bank\u2019s fraud line immediately - the first hours dramatically affect whether payments can be recalled. Do not send more money no matter what the scammer says.',
    questions: [
      { id: 'money', label: 'Did money change hands?', type: 'choice', options: ['Yes, via bank transfer', 'Yes, via card', 'Yes, via gift cards or crypto', 'No money sent'] },
      { id: 'details', label: 'Did you share passwords, codes, or ID documents?', type: 'yesno' },
      { id: 'contact', label: 'Are they still contacting you?', type: 'yesno' },
    ],
    plan: {
      now: [
        'Stop all contact with the scammer - they often promise refunds to extract more money.',
        'If money was sent, contact your bank or card provider\u2019s fraud team right now and ask about recall options.',
        'If you shared codes or passwords, change them everywhere they were used.',
      ],
      next: [
        'Report the scam to your national fraud reporting service and, if relevant, the platform it happened on.',
        'Keep all evidence: emails, numbers, transaction records, screenshots.',
        'Check your statements daily for a few weeks for follow-up fraud.',
      ],
      later: [
        'Talk about it with someone you trust - being scammed is common and the shame helps no one but the scammer.',
        'Learn the pressure patterns (urgency, secrecy, unusual payment methods) so you recognise them next time.',
      ],
    },
  },

  // ── Financial problems ──────────────────────────────────────────────
  {
    id: 'cant-pay-rent',
    categoryId: 'money',
    title: 'You cannot make this month\u2019s rent',
    blurb: 'Payday is too far away, the rent is due, and the numbers simply do not add up.',
    keywords: ['rent', 'eviction', 'landlord', 'housing', 'broke', 'bills', 'payment', 'debt'],
    urgentNote:
      'If you have received an eviction notice or court papers, contact a local housing advice service or legal aid clinic promptly - deadlines in housing matters are strict.',
    questions: [
      { id: 'amount', label: 'How much of the rent can you cover?', type: 'choice', options: ['All of it with a delay', 'Most of it', 'Less than half', 'None of it'] },
      { id: 'landlord', label: 'Is your landlord generally reasonable?', type: 'yesno' },
      { id: 'income', label: 'Is the shortfall a one-off or ongoing?', type: 'choice', options: ['One-off (unexpected bill, late pay)', 'Ongoing (income dropped)', 'Not sure yet'] },
    ],
    plan: {
      now: [
        'Talk to your landlord before the due date, not after - an honest plan beats silence every time.',
        'Prioritise: rent keeps your home, so it outranks most other bills and unsecured debts this month.',
        'Write down exactly what you can pay and when; a concrete offer changes the conversation.',
      ],
      next: [
        'Ask about a payment plan or a short deferral; many landlords prefer a plan to a vacancy.',
        'Look into local emergency rental assistance - many cities and employers have funds people rarely use.',
        'Freeze all non-essential spending until you are level again.',
      ],
      later: [
        'Start a small buffer fund so one bad month does not repeat this crisis.',
        'If the shortfall is ongoing, work out a realistic budget based on actual income, not hoped-for income.',
      ],
    },
  },
  {
    id: 'unexpected-bill',
    categoryId: 'money',
    title: 'A bill arrived you cannot afford',
    blurb: 'Medical, repair, tax - a bill that was never in the budget just landed.',
    keywords: ['bill', 'unexpected', 'medical bill', 'invoice', 'payment plan', 'debt', 'afford', 'debt collector'],
    urgentNote:
      'If the bill comes from a debt collector or threatens legal action, respond in writing within their stated deadline and seek free debt advice - ignoring it narrows your options.',
    questions: [
      { id: 'due', label: 'When is it due?', type: 'choice', options: ['Within days', 'Within a month', 'Already overdue'] },
      { id: 'correct', label: 'Is the amount correct and actually yours?', type: 'yesno' },
      { id: 'savings', label: 'Could you cover it from savings if stretched?', type: 'yesno' },
    ],
    plan: {
      now: [
        'Verify the bill is genuinely yours and the amount is right - billing errors are common.',
        'Do not ignore it; almost every provider offers more help before the due date than after.',
        'Work out the largest amount you could realistically pay and when.',
      ],
      next: [
        'Call the provider and ask for a payment plan or hardship programme - most large providers have one.',
        'If it is medical, ask for an itemised statement; errors are frequent and sometimes negotiable.',
        'Avoid high-interest quick loans if a plan is available - they turn one crisis into a longer one.',
      ],
      later: [
        'Add a "surprises" line to your monthly budget; they are not really surprises if they happen most years.',
      ],
    },
  },
  {
    id: 'lost-job',
    categoryId: 'money',
    title: 'You just lost your job',
    blurb: 'The role is gone, the income is gone, and the to-do list feels impossible.',
    keywords: ['job', 'fired', 'laid off', 'unemployment', 'redundancy', 'income', 'career', 'terminated'],
    urgentNote:
      'If you were dismissed abruptly, check the paperwork carefully - final pay, unused leave, and notice entitlements are often miscalculated, and deadlines to contest them can be short.',
    questions: [
      { id: 'notice', label: 'What kind of ending was it?', type: 'choice', options: ['Laid off / role eliminated', 'Fired', 'Contract ended', 'Resigned (already decided)'] },
      { id: 'runway', label: 'How many weeks can you cover expenses?', type: 'choice', options: ['Under 4 weeks', '1–3 months', 'More than 3 months'] },
      { id: 'benefits', label: 'Have you applied for unemployment benefits?', type: 'yesno' },
    ],
    plan: {
      now: [
        'Apply for unemployment benefits the same week - processing takes time and backdating is rarely automatic.',
        'Get the paperwork in order: contract, final payslip, anything in writing about the reason.',
        'Give yourself 48 hours before any big decisions; shock makes everything look more urgent than it is.',
      ],
      next: [
        'Build a bare-bones budget covering essentials only; know your real weekly survival number.',
        'Update your CV and tell your network you are looking - most jobs come through people, not portals.',
        'Contact references and former colleagues while the details are fresh.',
      ],
      later: [
        'Treat the search as a job itself with daily structure; open-ended worry is worse than a routine.',
        'Once employed again, rebuild an emergency fund covering three months of essentials.',
      ],
    },
  },
  {
    id: 'credit-card-spiral',
    categoryId: 'money',
    title: 'Credit card debt is snowballing',
    blurb: 'Minimum payments, growing interest, and the balance that will not sit still.',
    keywords: ['credit card', 'debt', 'interest', 'minimum payment', 'snowball', 'loans', 'spending'],
    urgentNote:
      'If you are missing payments across several debts or considering payday loans, speak to a free debt counselling service first - they negotiate with creditors for a living and their help is free.',
    questions: [
      { id: 'cards', label: 'How many cards or debts are involved?', type: 'choice', options: ['One', 'Two or three', 'Four or more'] },
      { id: 'minimum', label: 'Can you currently make minimum payments?', type: 'yesno' },
      { id: 'cause', label: 'What drove the debt?', type: 'choice', options: ['An emergency', 'Ongoing overspending', 'Loss of income', 'A mix of things'] },
    ],
    plan: {
      now: [
        'List every debt with its balance, interest rate, and minimum payment - you cannot manage what you avoid looking at.',
        'Stop using the cards for new spending; even a pause changes the trajectory.',
        'Set all payments to automatic so nothing slides further.',
      ],
      next: [
        'Pay the minimum on everything, then throw everything spare at the highest-interest debt.',
        'Ask providers about hardship programmes or balance transfers to lower rates.',
        'Consider a free session with a debt counselling charity - they often find options you have not seen.',
      ],
      later: [
        'Track spending for a full month without judgement; patterns are easier to change than moments.',
        'Celebrate milestones - paying off debt is a marathon and motivation needs fuel.',
      ],
    },
  },

  // ── Academic and work crises ────────────────────────────────────────
  {
    id: 'exam-tomorrow-unprepared',
    categoryId: 'work-study',
    title: 'Big exam tomorrow and you are not ready',
    blurb: 'The date arrived faster than your preparation, and panic is eating study time.',
    keywords: ['exam', 'test', 'study', 'unprepared', 'student', 'revision', 'cram', 'deadline'],
    questions: [
      { id: 'scope', label: 'How much of the material have you covered?', type: 'choice', options: ['Most of it', 'About half', 'Barely started'] },
      { id: 'format', label: 'What kind of exam is it?', type: 'choice', options: ['Multiple choice', 'Essay-based', 'Problem-solving / maths', 'Practical or oral'] },
      { id: 'sleep', label: 'How many hours can you sleep tonight?', type: 'choice', options: ['7 or more', '5–6', '4 or fewer'] },
    ],
    plan: {
      now: [
        'List the topics and mark which are worth the most marks - study by value, not by comfort.',
        'Skim summaries and end-of-chapter questions first; breadth beats perfection tonight.',
        'Decide now when you stop studying and protect your sleep - a rested brain recalls more than a crammed one.',
      ],
      next: [
        'In the morning, review only your own notes and summaries, not new material.',
        'Eat something and arrive early enough that logistics do not eat your composure.',
        'Plan your time inside the exam: do high-value questions first and never leave sections blank.',
      ],
      later: [
        'If it went badly, ask about resits or weightings - one exam rarely decides everything.',
        'For next time: schedule revision against the exam date at the start of term, not the night before.',
      ],
    },
  },
  {
    id: 'deadline-missed-work',
    categoryId: 'work-study',
    title: 'You are about to miss a major work deadline',
    blurb: 'The date is here, the work is not done, and your manager is about to find out.',
    keywords: ['deadline', 'work', 'project', 'late', 'manager', 'overdue', 'deliverable', 'report'],
    questions: [
      { id: 'gap', label: 'How far from done are you?', type: 'choice', options: ['Hours away', 'A day or two away', 'Not close'] },
      { id: 'quality', label: 'Could a reduced version ship on time?', type: 'yesno' },
      { id: 'told', label: 'Does your manager know the real status?', type: 'yesno' },
    ],
    plan: {
      now: [
        'Tell your manager before the deadline, not after - early bad news is professionalism, late bad news is a problem.',
        'Propose options, not apologies: a trimmed version now, a full version on a specific new date.',
        'Cut scope, not quality: strip nice-to-haves rather than shipping something sloppy.',
      ],
      next: [
        'Deliver exactly what you promised in the conversation, even if it is small.',
        'Write down what caused the delay honestly - estimates, dependencies, or scope - and share the lesson.',
      ],
      later: [
        'Give progress updates early in projects; nobody should be surprised by a deadline.',
        'Pad your estimates: whatever number first comes to mind, add half again.',
      ],
    },
  },
  {
    id: 'failing-class',
    categoryId: 'work-study',
    title: 'Failing a class or course',
    blurb: 'Halfway through the term, the grades are bad, and the gap feels too wide.',
    keywords: ['failing', 'class', 'course', 'grades', 'student', 'professor', 'tutor', 'academic', 'probation'],
    questions: [
      { id: 'point', label: 'What point in the term are you at?', type: 'choice', options: ['Early (first third)', 'Middle', 'Finals approaching'] },
      { id: 'cause', label: 'What is the main cause?', type: 'choice', options: ['Material is too hard', 'Not enough time', 'Personal issues spilling over', 'Lost interest or motivation'] },
      { id: 'help', label: 'Have you talked to the instructor?', type: 'yesno' },
    ],
    plan: {
      now: [
        'Calculate exactly what grades you need on remaining work - the real number is usually less terrifying than the fear.',
        'Go to office hours or email the instructor; instructors respect students who show up with a plan.',
        'Find out about tutoring, study groups, or academic skills workshops at your institution.',
      ],
      next: [
        'Rework your weekly schedule around the hardest course, not the most enjoyable one.',
        'Consider whether dropping the course (with its deadline in mind) is a strategic option rather than a failure.',
        'If personal issues are the cause, your student services or advisor can often arrange extensions.',
      ],
      later: [
        'Check in on your grades every two weeks so the next gap is small when it appears.',
        'Ask earlier - the students who seem effortless are usually the ones who asked questions in week two.',
      ],
    },
  },
  {
    id: 'conflict-boss',
    categoryId: 'work-study',
    title: 'Serious conflict with your boss',
    blurb: 'Every conversation goes badly, and going to work now costs you sleep.',
    keywords: ['boss', 'conflict', 'manager', 'workplace', 'argument', 'difficult', 'hr', 'toxic'],
    urgentNote:
      'If the conflict involves harassment, discrimination, or threats, document everything in writing with dates and speak to HR or an employment advice service - this is beyond everyday workplace friction.',
    questions: [
      { id: 'nature', label: 'What is the conflict about?', type: 'choice', options: ['Work style or expectations', 'A specific decision or project', 'Feeling unfairly treated', 'Personality clash'] },
      { id: 'talked', label: 'Have you tried discussing it directly?', type: 'yesno' },
      { id: 'witness', label: 'Are there others who see the same pattern?', type: 'yesno' },
    ],
    plan: {
      now: [
        'Write down the specific incidents, dates, and what was said - memory and detail matter later.',
        'Separate the behaviour from the person: name the pattern, not the character, if you talk it through.',
        'Talk to one trusted colleague to reality-check your reading of the situation.',
      ],
      next: [
        'Request a calm, private conversation focused on one concrete change you need.',
        'If direct talk fails, involve HR or a mentor with your notes ready.',
        'Start quietly reviewing your options elsewhere - leverage changes a difficult conversation.',
      ],
      later: [
        'Protect your references and keep your work record clean, whatever the outcome.',
        'Notice early warning signs in future roles: how managers handle disagreement tells you a lot.',
      ],
    },
  },
  {
    id: 'presentation-panic',
    categoryId: 'work-study',
    title: 'Major presentation tomorrow and you are dreading it',
    blurb: 'The slides exist, the fear does too, and sleep is not coming easily.',
    keywords: ['presentation', 'speech', 'public speaking', 'anxiety', 'slides', 'pitch', 'stage fright'],
    questions: [
      { id: 'prep', label: 'How prepared is the content?', type: 'choice', options: ['Solid', 'Rough edges', 'Thrown together'] },
      { id: 'experience', label: 'Have you presented before?', type: 'yesno' },
      { id: 'stakes', label: 'What are the stakes?', type: 'choice', options: ['Grade or evaluation', 'Job-related', 'Low stakes'] },
    ],
    plan: {
      now: [
        'Practise out loud once, timed - reading silently in your head is not rehearsal.',
        'Prepare your first two sentences word for word; the start is where fear peaks.',
        'Cut slides rather than speeding up; fewer slides, said clearly, always beats a rush.',
      ],
      next: [
        'Arrive early, test the tech, and have your slides on a USB stick and in the cloud.',
        'Breathe slowly before you start; a few long exhales lower your heart rate more than another read-through.',
        'Remember: the audience wants you to do well - nobody is rooting for failure.',
      ],
      later: [
        'Build a personal template so every future talk starts from structure, not a blank page.',
        'Volunteer for low-stakes speaking chances; the fear shrinks with repetitions, not with avoiding.',
      ],
    },
  },
  {
    id: 'group-project-failing',
    categoryId: 'work-study',
    title: 'Group project falling apart',
    blurb: 'Some teammates are gone, the deadline is close, and the pieces do not fit together.',
    keywords: ['group project', 'team', 'teammates', 'collaboration', 'free-rider', 'school project', 'coordination'],
    questions: [
      { id: 'status', label: 'Where is the work overall?', type: 'choice', options: ['Mostly done, needs assembly', 'Half done', 'Barely started'] },
      { id: 'contact', label: 'Can you reach the missing teammates?', type: 'yesno' },
      { id: 'time', label: 'How much time is left?', type: 'choice', options: ['A few days', 'About a week', 'More than a week'] },
    ],
    plan: {
      now: [
        'Get a clear picture: list every deliverable and who owns what, then identify the actual gaps.',
        'Message missing teammates with specific, small asks - "can you do section B by Thursday" beats "please help".',
        'Protect the essentials: figure out the minimum viable project that can pass.',
      ],
      next: [
        'Reassign critical work; do not let parts you cannot control sink the parts you can.',
        'Tell the instructor about the situation factually if teammates are unreachable - this protects your grade.',
        'Assemble early so integration issues surface while there is still time to fix them.',
      ],
      later: [
        'At project kickoff, agree deadlines and consequences in writing; group projects fail from ambiguity, not laziness.',
      ],
    },
  },

  // ── Home emergencies ────────────────────────────────────────────────
  {
    id: 'burst-pipe',
    categoryId: 'home',
    title: 'Burst pipe or major leak',
    blurb: 'Water is going where water should not go, and it is not stopping.',
    keywords: ['pipe', 'leak', 'water', 'flood', 'plumbing', 'burst', 'shut off', 'damage'],
    urgentNote:
      'If water is near electrical outlets, appliances, or your fuse box, do not touch anything wet - turn off electricity at the main switch if it is safe, and call an emergency plumber.',
    questions: [
      { id: 'severity', label: 'How bad is the water flow?', type: 'choice', options: ['Dripping', 'Steady stream', 'Flooding'] },
      { id: 'main', label: 'Do you know where the water shut-off valve is?', type: 'yesno' },
      { id: 'insurance', label: 'Do you have home or renters insurance?', type: 'yesno' },
    ],
    plan: {
      now: [
        'Turn off the water at the main shut-off valve - usually where the pipe enters the house.',
        'Switch off electricity to affected areas at the fuse box if water is near anything electrical.',
        'Move belongings away from the water; start photographing the damage for insurance.',
      ],
      next: [
        'Call a plumber - state that it is an active leak so you are prioritised.',
        'Drain remaining water by opening the lowest tap in the house.',
        'Start drying: towels, buckets, and a wet vacuum if you can get one; standing water becomes mould fast.',
      ],
      later: [
        'File the insurance claim with photos and a list of damaged items.',
        'Insulate pipes before winter and know your shut-off location for good.',
      ],
    },
  },
  {
    id: 'locked-out-home',
    categoryId: 'home',
    title: 'Locked out of your home',
    blurb: 'The door just closed, the keys are inside, and the evening just changed shape.',
    keywords: ['locked out', 'keys', 'locksmith', 'door', 'lock', 'house', 'entry'],
    urgentNote:
      'If a child, elderly person, or pet is alone inside, treat it as an emergency: call a 24-hour locksmith immediately and explain the urgency.',
    questions: [
      { id: 'spare', label: 'Is there a spare key anywhere?', type: 'yesno' },
      { id: 'tonight', label: 'Is it freezing outside or getting dark?', type: 'yesno' },
      { id: 'lock', label: 'Do you know what type of lock it is?', type: 'choice', options: ['Standard key lock', 'Smart lock or keypad', 'Deadbolt', 'Not sure'] },
    ],
    plan: {
      now: [
        'Check all doors and windows once - people are often locked out with a side door open (only enter your own home).',
        'Call or message anyone who might have a spare key: flatmate, neighbour, family, landlord.',
        'If nobody can help, find a local 24-hour locksmith and get the price before agreeing.',
      ],
      next: [
        'Only use a certified locksmith; check reviews and ask for the total cost including call-out.',
        'If you are stuck waiting somewhere cold, prioritise a warm café or lobby over waiting outside.',
      ],
      later: [
        'Give a spare key to a trusted neighbour, or fit a lockbox.',
        'Consider a smart lock if your door setup allows it.',
      ],
    },
  },
  {
    id: 'power-outage',
    categoryId: 'home',
    title: 'Power outage at home',
    blurb: 'Everything stopped humming, the lights are out, and the fridge is ticking.',
    keywords: ['power', 'outage', 'electricity', 'blackout', 'tripped', 'fuse box', 'circuit', 'heating'],
    urgentNote:
      'If you smell burning or see sparks from outlets or the fuse box, leave the area and call the emergency fire service - do not investigate an overheating electrical panel yourself.',
    questions: [
      { id: 'neighbours', label: 'Are the neighbours affected too?', type: 'choice', options: ['Yes, whole street', 'Only my building', 'Only my home'] },
      { id: 'fuse', label: 'Have you checked the fuse box?', type: 'yesno' },
      { id: 'duration', label: 'Is heating or medical equipment affected?', type: 'yesno' },
    ],
    plan: {
      now: [
        'Check the fuse box first; a single tripped breaker explains many "outages".',
        'If the whole street is dark, report it to your electricity provider - their website or app usually shows known outages.',
        'Keep the fridge and freezer closed; a full freezer holds temperature for about two days.',
      ],
      next: [
        'Use torches, not candles, wherever possible - fires spike during outages.',
        'If heating is out and it is cold, layer up, close internal doors, and consider going to a warm public place.',
        'Unplug sensitive electronics so a surge does not fry them when power returns.',
      ],
      later: [
        'Keep one torch per person with known-working batteries, and a charged power bank.',
        'Learn which breaker controls what and label the fuse box.',
      ],
    },
  },
  {
    id: 'heating-failure',
    categoryId: 'home',
    title: 'Heating broke down in cold weather',
    blurb: 'The boiler or heater is silent, the forecast is grim, and the house is cooling down.',
    keywords: ['heating', 'boiler', 'furnace', 'broken', 'cold', 'winter', 'no heat', 'radiator'],
    urgentNote:
      'If you have a baby, elderly person, or someone with serious illness at home and no way to keep warm, contact your local emergency services or council for urgent help - hypothermia is a real risk indoors.',
    questions: [
      { id: 'system', label: 'What type of heating?', type: 'choice', options: ['Gas boiler', 'Electric heating', 'Oil or wood', 'Heat pump'] },
      { id: 'display', label: 'Is it showing an error code or light?', type: 'yesno' },
      { id: 'temp', label: 'How cold is it inside?', type: 'choice', options: ['Chilly but liveable', 'Below 15°C / 59°F', 'Near freezing'] },
    ],
    plan: {
      now: [
        'Check the basics: thermostat settings, power supply, and any error code on the display.',
        'Many modern boilers reset with a simple restart sequence - check the manual or the manufacturer\u2019s site for your model.',
        'Close doors and curtains to hold the heat you have; dress in layers rather than heating empty rooms.',
      ],
      next: [
        'Book an emergency heating technician - cold snaps mean queues, so call early in the day.',
        'If your landlord provides the heating, notify them in writing today; most places require timely repair.',
        'Use safe supplemental heat only: proper electric heaters, never ovens or outdoor fuel burners indoors (carbon monoxide risk).',
      ],
      later: [
        'Service the boiler annually before winter, not during it.',
        'Know your system\u2019s pressure gauge and reset procedure so minor issues stay minor.',
      ],
    },
  },
  {
    id: 'pest-infestation',
    categoryId: 'home',
    title: 'Pests have moved in',
    blurb: 'Mice, ants, or worse - uninvited guests that multiply faster than you can squash them.',
    keywords: ['pests', 'mice', 'rats', 'ants', 'cockroach', 'infestation', 'exterminator', 'insects'],
    questions: [
      { id: 'type', label: 'What kind of pest?', type: 'choice', options: ['Mice or rats', 'Ants or small insects', 'Cockroaches', 'Bedbugs', 'Not sure'] },
      { id: 'scale', label: 'How many have you seen?', type: 'choice', options: ['One or two', 'Regular sightings', 'Many, and signs everywhere'] },
      { id: 'rent', label: 'Do you rent or own?', type: 'choice', options: ['Rent', 'Own'] },
    ],
    plan: {
      now: [
        'Remove what attracts them: sealed food containers, bins with lids, no pet food left out overnight.',
        'Identify entry points - under doors, pipe gaps, window seals - and note them for sealing.',
        'If you rent, photograph the evidence and notify your landlord in writing; pest control is often their responsibility.',
      ],
      next: [
        'Choose treatment matched to the pest: traps for mice, gel bait for cockroaches, professional heat treatment for bedbugs.',
        'Bedbugs especially need professional treatment - DIY sprays usually scatter them deeper.',
        'Keep a log of sightings to show the professional where activity concentrates.',
      ],
      later: [
        'Seal the entry points properly once the infestation is handled.',
        'Inspect second-hand furniture carefully before bringing it home.',
      ],
    },
  },

  // ── Health and wellbeing ────────────────────────────────────────────
  {
    id: 'burnout',
    categoryId: 'health',
    title: 'Burnout and exhaustion',
    blurb: 'Not tired - hollow. Rest does not reach it, and everything feels heavy.',
    keywords: ['burnout', 'exhaustion', 'tired', 'overwhelm', 'work stress', 'energy', 'rest', 'recovery'],
    urgentNote:
      'If you are having thoughts of harming yourself or not wanting to be here, please contact a mental health crisis line or emergency services right now - you deserve support, and help is available.',
    questions: [
      { id: 'duration', label: 'How long have you felt this way?', type: 'choice', options: ['A few weeks', 'A few months', 'Longer than I can remember'] },
      { id: 'source', label: 'What is the main source?', type: 'choice', options: ['Work or study', 'Caring responsibilities', 'A mix without pause', 'Not sure'] },
      { id: 'control', label: 'Can you change anything about your workload?', type: 'yesno' },
    ],
    plan: {
      now: [
        'Acknowledge it: burnout is a signal, not a personal failing - the tank is empty, not the person broken.',
        'Cut one thing this week, not everything: cancel, delegate, or postpone a single commitment.',
        'Protect sleep first; it is the foundation every other recovery step stands on.',
      ],
      next: [
        'Have the workload conversation - with your manager, family, or whoever holds the other end of the load.',
        'Rebuild the basics in small steps: regular meals, a daily walk, one social contact per week.',
        'See a doctor to rule out physical causes (thyroid, anaemia, depression) - exhaustion has medical explanations worth checking.',
      ],
      later: [
        'Redefine rest: scrolling is not recovery; find what actually refills you and schedule it like a meeting.',
        'Watch for early warning signs (dread on Sunday nights, cynicism, irritability) and act on them at a whisper, not a scream.',
      ],
    },
  },
  {
    id: 'panic-attack',
    categoryId: 'health',
    title: 'Anxiety or panic attacks',
    blurb: 'Your heart races, your chest tightens, and your body is sounding an alarm your mind did not send.',
    keywords: ['anxiety', 'panic attack', 'stress', 'breathing', 'fear', 'heart racing', 'calm'],
    urgentNote:
      'If this is the first time you have felt these symptoms, or if chest pain is severe, seek medical help immediately - panic attacks feel life-threatening, but the first episode should still be checked by a doctor.',
    questions: [
      { id: 'frequency', label: 'How often does this happen?', type: 'choice', options: ['First time recently', 'Occasionally', 'Frequently'] },
      { id: 'trigger', label: 'Do you know what triggers it?', type: 'yesno' },
      { id: 'help', label: 'Have you spoken to a professional about it?', type: 'yesno' },
    ],
    plan: {
      now: [
        'Breathe out slowly and longer than you breathe in - the long exhale calms the nervous system.',
        'Name five things you can see, four you can touch, three you can hear; grounding interrupts the spiral.',
        'Remind yourself: it is uncomfortable, not dangerous, and it peaks within minutes.',
      ],
      next: [
        'See a doctor to confirm what is happening and rule out physical causes.',
        'Notice your triggers - caffeine, deadlines, specific places - not to avoid them, but to approach them gradually.',
        'Consider therapy; anxiety responds very well to structured approaches like CBT.',
      ],
      later: [
        'Build a daily practice that lowers baseline anxiety: movement, sleep, and less caffeine are unglamorous but effective.',
        'Tell one trusted person what a panic attack feels like for you, so they can help instead of panic themselves.',
      ],
    },
  },
  {
    id: 'illness-alone',
    categoryId: 'health',
    title: 'Sick and living alone',
    blurb: 'Fever, weakness, nobody in the next room - being ill alone is its own special kind of bad.',
    keywords: ['sick', 'illness', 'fever', 'flu', 'alone', 'medicine', 'rest', 'recovery', 'doctor'],
    urgentNote:
      'Call a doctor or emergency line now if you have trouble breathing, chest pain, confusion, a stiff neck with fever, or symptoms that are getting rapidly worse - these are not "wait and see" signs.',
    questions: [
      { id: 'severity', label: 'How bad is it?', type: 'choice', options: ['Miserable but manageable', 'Quite bad', 'I am honestly worried'] },
      { id: 'supplies', label: 'Do you have basic medicine and food in the house?', type: 'yesno' },
      { id: 'contact', label: 'Is there someone who could check on you?', type: 'yesno' },
    ],
    plan: {
      now: [
        'Check your temperature if you can; write down your symptoms and when they started.',
        'If you are worried at all, call a medical advice line - most countries have a free 24-hour one; a phone call is easier than a waiting room when you are weak.',
        'Hydrate before anything else: water, broth, or rehydration solution, small sips often.',
      ],
      next: [
        'Ask a friend, neighbour, or delivery service to bring medicine and easy food - people rarely mind and usually care.',
        'Tell one person that you are unwell and agree on a check-in time.',
        'Rest properly: cancel what can be cancelled, and let the body spend its energy on healing.',
      ],
      later: [
        'Build a small "sick kit": fever medicine, rehydration salts, thermometer, and easy long-life food.',
        'Keep emergency contacts and your medical details somewhere visible and on your phone.',
      ],
    },
  },
  {
    id: 'overwhelm-spiral',
    categoryId: 'health',
    title: 'Everything is piling up and you are frozen',
    blurb: 'So many tasks, forms, and worries that doing anything at all feels impossible.',
    keywords: ['overwhelm', 'procrastination', 'frozen', 'paralysis', 'too much', 'anxiety', 'tasks', 'stuck'],
    questions: [
      { id: 'urgency', label: 'Is anything truly urgent (deadline today, legal, health)?', type: 'yesno' },
      { id: 'count', label: 'Roughly how many things are piling up?', type: 'choice', options: ['A handful', 'A dozen', 'More than I can count'] },
      { id: 'sleep', label: 'Have you been sleeping okay?', type: 'yesno' },
    ],
    plan: {
      now: [
        'Do a brain dump: write every single thing down on paper - the pile is always smaller written than felt.',
        'Circle only the one item with a real deadline today; the rest can wait and probably will.',
        'Set a 10-minute timer and do just the first small step of that one thing; starting is the hard part, and it gets easier.',
      ],
      next: [
        'Handle one item per day, fully, rather than touching ten in a panic - completion reduces anxiety faster than progress.',
        'Automate or delete what keeps recurring: set up autopay for bills, unsubscribe from what nags you.',
        'If the freeze comes with low mood or poor sleep for weeks, talk to a doctor - this pattern often responds well to support.',
      ],
      later: [
        'Keep a single trusted list for everything, so worries have a home before they become a pile.',
        'Notice that the freeze is fear, not laziness - treating yourself kindly shortens it every time.',
      ],
    },
  },

  // ── Personal and family emergencies ─────────────────────────────────
  {
    id: 'breakup',
    categoryId: 'personal',
    title: 'A relationship just ended',
    blurb: 'The person, the plans, the daily habits - all suddenly gone, and the silence is loud.',
    keywords: ['breakup', 'relationship', 'divorce', 'separation', 'heartbreak', 'loneliness', 'grief'],
    urgentNote:
      'If the relationship involved threats, harassment, or you feel unsafe, contact a domestic abuse support service or the police - your safety comes before any of the steps below.',
    questions: [
      { id: 'when', label: 'How recent was it?', type: 'choice', options: ['Days', 'A few weeks', 'Longer'] },
      { id: 'living', label: 'Do you live together?', type: 'yesno' },
      { id: 'shared', label: 'Are finances or children involved?', type: 'choice', options: ['Neither', 'Finances only', 'Children', 'Both'] },
    ],
    plan: {
      now: [
        'Let the first shock happen: cry, sleep, eat something - the body needs care before the mind can plan.',
        'Tell one or two trusted people so you are not carrying it alone today.',
        'If you live together, agree (even briefly) who stays where tonight; distance helps early on.',
      ],
      next: [
        'Handle the practical split calmly and in writing: money, belongings, and any shared commitments.',
        'Mute or unfollow for now - seeing updates hurts without teaching you anything.',
        'Rebuild routine before big decisions; do not make permanent choices in acute grief.',
      ],
      later: [
        'Expect grief in waves, including good days followed by bad ones - that is normal, not a relapse.',
        'When you are steadier, reflect on what you learned without turning it into self-blame.',
      ],
    },
  },
  {
    id: 'family-conflict',
    categoryId: 'personal',
    title: 'A serious family conflict',
    blurb: 'A fight, a rift, or years of tension - and every family gathering is now a minefield.',
    keywords: ['family', 'conflict', 'argument', 'fight', 'parents', 'siblings', 'estrangement', 'tension'],
    urgentNote:
      'If there is violence, abuse, or you fear for anyone\u2019s safety, contact emergency services or a domestic abuse helpline - resolving conflict is for when everyone is safe.',
    questions: [
      { id: 'topic', label: 'What is at the centre of it?', type: 'choice', options: ['Money or inheritance', 'Life choices', 'Old wounds reopened', 'Communication breakdown'] },
      { id: 'contact', label: 'Are you currently in contact?', type: 'yesno' },
      { id: 'others', label: 'Are other family members taking sides?', type: 'yesno' },
    ],
    plan: {
      now: [
        'Decide what you actually want from the relationship: closeness, civility, distance, or clarity - the strategy differs for each.',
        'Give it a day before responding to anything said in anger; family words land harder than most.',
        'Write the message you want to send, sleep on it, then shorten it by half.',
      ],
      next: [
        'Have the conversation about the issue, not the history - one topic at a time works better in families.',
        'If direct talk keeps failing, a neutral family mediator can structure it better than another attempt alone.',
        'Protect the people around you, especially children, from being messengers or referees.',
      ],
      later: [
        'Accept what you cannot change: you can control your half, and often that is where the healing starts.',
        'Keep boundaries once set; a boundary without consistency is just a suggestion.',
      ],
    },
  },
  {
    id: 'friend-falling-out',
    categoryId: 'personal',
    title: 'A close friendship just broke',
    blurb: 'A betrayal, a blow-up, or a slow fade that finally snapped - and losing a friend hurts like any loss.',
    keywords: ['friendship', 'friend', 'falling out', 'betrayal', 'argument', 'loneliness', 'drifting'],
    questions: [
      { id: 'cause', label: 'What happened?', type: 'choice', options: ['A big argument', 'Betrayal of trust', 'Slow drifting apart', 'One side went quiet'] },
      { id: 'want', label: 'Do you want to repair it?', type: 'choice', options: ['Yes, this friendship matters', 'Not sure yet', 'No, but it still hurts'] },
      { id: 'shared', label: 'Do you share a friend group?', type: 'yesno' },
    ],
    plan: {
      now: [
        'Do not send the long message tonight - write it if you must, but sleep on it.',
        'Separate what happened from what it means about you; one rupture is not the story of who you are.',
        'Tell a neutral friend only what you would be comfortable with them repeating.',
      ],
      next: [
        'If repair is what you want, reach out once, briefly and without blame - one clear message, not a campaign.',
        'If they need distance, respect it; friendship is voluntary, and pressure rarely rebuilds trust.',
        'Invest in one or two other connections this month, even small ones - isolation makes every loss feel bigger.',
      ],
      later: [
        'If it ended, let it teach you what you need in a friend rather than what you did wrong.',
        'Say the hard things earlier next time; most friendships break on the unsaid.',
      ],
    },
  },
  {
    id: 'caring-for-relative',
    categoryId: 'personal',
    title: 'A relative suddenly needs your care',
    blurb: 'An accident, illness, or decline - and you are now a carer as well as a child, sibling, or parent.',
    keywords: ['carer', 'caregiver', 'relative', 'elderly', 'parents', 'illness', 'hospital', 'support'],
    urgentNote:
      'If your relative has been hospitalised, ask the hospital for their discharge planning team early - they coordinate care, equipment, and benefits, and early requests get better outcomes.',
    questions: [
      { id: 'urgency', label: 'How urgent is the need?', type: 'choice', options: ['This week', 'Ongoing but manageable', 'Escalating gradually'] },
      { id: 'alone', label: 'Are you the only person who can do this?', type: 'yesno' },
      { id: 'work', label: 'Does it clash with your job?', type: 'yesno' },
    ],
    plan: {
      now: [
        'Get clarity on the actual care needs from doctors or nurses - "worry" needs specifics to become a plan.',
        'List what you can and cannot provide honestly; you cannot pour from an empty cup, and pretending otherwise helps nobody.',
        'Contact siblings or other relatives with specific asks, not vague hints.',
      ],
      next: [
        'Find out about support: carer benefits, respite care, community services, and carer support groups exist in most places.',
        'Tell your employer; many have carer leave policies or flexibility you will not know about unless you ask.',
        'Keep a simple record of appointments, medications, and key contacts in one shared place.',
      ],
      later: [
        'Schedule your own rest as non-negotiable; carer burnout is the fastest way the whole plan collapses.',
        'Review the care plan regularly - needs change, and so should the arrangement.',
      ],
    },
  },
  {
    id: 'bad-news-overwhelm',
    categoryId: 'personal',
    title: 'You just received terrible news',
    blurb: 'A diagnosis, a death, a loss - and the world keeps asking you to function.',
    keywords: ['bad news', 'grief', 'death', 'loss', 'diagnosis', 'shock', 'bereavement', 'coping'],
    urgentNote:
      'If the news involves a death, you do not need to do everything today. Formalities can wait hours or days; urgent only means the first hours with immediate family. If you feel unable to stay safe, contact a crisis line now.',
    questions: [
      { id: 'type', label: 'What kind of news is it?', type: 'choice', options: ['Death of someone close', 'A serious diagnosis', 'A major loss (job, home, pet)', 'Something else heavy'] },
      { id: 'support', label: 'Is someone with you or reachable right now?', type: 'yesno' },
      { id: 'tasks', label: 'Are there immediate practical demands?', type: 'yesno' },
    ],
    plan: {
      now: [
        'You do not have to decide anything right now. Shock is your brain protecting you; let it.',
        'Tell one person what happened - even just "something awful happened, can we talk later".',
        'Meet only your basic needs today: water, food if you can, rest, and quiet.',
      ],
      next: [
        'Let people help specifically: "could you bring dinner Thursday" works better than "let me know if you need anything".',
        'When you are ready, write down the practical tasks (notifications, paperwork, arrangements) so they stop circling in your head.',
        'Ask about formalities gently - most have deadlines measured in weeks or months, not hours.',
      ],
      later: [
        'Grief is not a problem to solve; it moves at its own pace, and waves months later are normal.',
        'Consider talking to a professional if the weight does not soften with time - support is not a last resort.',
      ],
    },
  },
];

export const customSituation: Situation = {
  id: 'custom-situation',
  categoryId: 'personal',
  title: 'Your own situation',
  blurb: 'A plan built around what you told us.',
  keywords: [],
  questions: [],
  plan: {
    now: [
      'Write down the single most urgent consequence of the situation - the thing that hurts most if ignored today.',
      'Tell one trusted person what happened; saying it out loud shrinks it and brings help.',
      'Handle only the essentials today: safety, shelter, food, and sleep come before fixing everything.',
      'If the situation involves danger to health, safety, or your legal standing, contact the appropriate professional service before anything else.',
    ],
    next: [
      'Break the problem into three parts: what you can fix yourself, what needs someone else, and what only time can heal.',
      'Contact whoever is directly involved - companies, schools, landlords, and officials deal with situations like this daily and usually have a process.',
      'Write down every phone call, name, and reference number; a simple paper trail prevents repeats and disputes.',
      'Ask specifically for what you need - "could you extend the deadline to Friday" works better than explaining the whole story.',
    ],
    later: [
      'Review what happened once the dust settles: what warning signs existed, and what would soften this next time.',
      'Set up one small safeguard - a backup, a fund, a saved contact, a checklist - so this particular bad day is less bad if it returns.',
      'Be kind to yourself: surviving a worst day is a skill, and you just practised it.',
    ],
  },
};

const ndmaSachet = { label: 'NDMA SACHET - official disaster portal', url: 'https://sachet.ndma.gov.in/HelpDesk' };
const incoisTsunami = { label: 'INCOIS Indian Tsunami Early Warning Centre', url: 'https://tsunami.incois.gov.in/TEWS/searlywarnings.jsp' };
const indiaHelplines = { label: 'India.gov.in official helpline directory', url: 'https://www.india.gov.in/directory/helpline' };

export const disasterSituations: Situation[] = [
  {
    id: 'fire-home-building',
    categoryId: 'disasters',
    title: 'Fire at home or in a building',
    blurb: 'Smoke or flames where people live or work - evacuation comes before everything else.',
    keywords: ['fire', 'house fire', 'burning', 'smoke', 'building', 'flames', 'evacuate', 'burned', 'burning house', 'house burning'],
    urgentNote:
      'Get out and stay out. Call 112 or 101 (Fire and Rescue, India) immediately. Never re-enter a burning building and do not attempt to fight a spreading fire yourself. If clothes catch fire: stop, drop to the ground, cover your face, and roll until the flames are out.',
    officialSources: [indiaHelplines, ndmaSachet],
    questions: [
      { id: 'status', label: 'What is your current situation?', type: 'choice', options: ['I am safe, outside the building', 'I am inside but can leave safely', 'I am trapped or cannot leave', 'Someone is still inside'] },
      { id: 'size', label: 'How would you describe the fire?', type: 'choice', options: ['Small and contained (e.g. a bin)', 'Spreading smoke or flames', 'Whole room or building involved', 'It is now under control (fire service attended)'] },
      { id: 'called', label: 'Have emergency services been called?', type: 'yesno' },
    ],
    plan: {
      now: [
        'If you have not already: leave the building immediately by the nearest safe exit and call 112 or 101 from outside.',
        'Stay low if there is smoke - cleaner air is closer to the floor - and feel doors for heat before opening them.',
        'Do not use lifts, do not stop for belongings, and never go back inside for any reason.',
        'If someone is missing, tell the fire service on arrival - do not search for them yourself.',
      ],
      next: [
        'Move to a safe assembly point well away from the building and account for everyone who was inside.',
        'Do not re-enter even if the fire looks out - wait for the fire service to declare it safe.',
        'Arrange emergency shelter with family, friends, or local authorities if your home is uninhabitable.',
        'Contact your insurer as soon as practical; keep records of everything for the claim.',
      ],
      later: [
        'Request the fire report - you will need it for insurance and any investigation.',
        'Do not use fire-damaged appliances, electrics, or gas until they have been professionally checked.',
        'Fit or check smoke alarms on every level, and agree a family escape plan with two exits.',
      ],
    },
  },
  {
    id: 'kitchen-workplace-fire',
    categoryId: 'disasters',
    title: 'Kitchen or workplace fire',
    blurb: 'A pan on the stove, faulty wiring, or an over-loaded socket has caught alight.',
    keywords: ['kitchen fire', 'fire', 'stove', 'pan', 'oil fire', 'cooking', 'workplace', 'office fire', 'electrical fire', 'wiring'],
    urgentNote:
      'Never throw water on an oil or electrical fire - it causes a violent flare-up. If the fire is larger than a small bin or spreading, evacuate and call 112 or 101. Do not attempt to fight a fire unless it is very small, you have a clear escape route behind you, and you have the right extinguisher.',
    officialSources: [indiaHelplines],
    questions: [
      { id: 'source', label: 'What caught fire?', type: 'choice', options: ['Cooking oil or a pan on the stove', 'Electrical appliance or wiring', 'Paper, bin, or general material', 'Gas stove flame or leak'] },
      { id: 'control', label: 'Is the fire spreading?', type: 'choice', options: ['No, it is small and contained', 'Yes, it is growing', 'It has just been extinguished', 'I am not sure - there is heavy smoke'] },
      { id: 'injured', label: 'Has anyone been burned or hurt?', type: 'yesno' },
    ],
    plan: {
      now: [
        'If it is a pan fire: turn off the heat if you can do so safely, cover the pan with a lid or a fire blanket to smother it, and leave it to cool - never move it or use water.',
        'If it is electrical: switch off power at the mains only if the switch is safely reachable; otherwise evacuate.',
        'If the fire is bigger than the appliance it started on, or smoke is filling the room, leave immediately and call 112 or 101.',
        'Raise the alarm so everyone else leaves too - fires double in size in under a minute.',
      ],
      next: [
        'For any burn: cool it with cool running water for at least 20 minutes - never ice, butter, or ointments - and seek medical help (102) for burns larger than the person\u2019s palm, or on the face, hands, or joints.',
        'Ventilate the area only after the fire is fully out; smouldering material can reignite.',
        'At work, report the incident to your supervisor and fire safety officer - it is usually a legal requirement.',
        'Do not use the affected cooking, wiring, or appliances until a professional has checked them.',
      ],
      later: [
        'Find the cause: unattended cooking, overloaded sockets, and damaged wiring cause most of these fires.',
        'Keep an appropriate extinguisher (never water near oil or electrics) and a fire blanket where the risk is.',
        'Do a walkthrough of escape routes at home and at work so the next alarm has a rehearsed answer.',
      ],
    },
  },
  {
    id: 'wildfire-smoke',
    categoryId: 'disasters',
    title: 'Nearby wildfire or dangerous smoke',
    blurb: 'A fire is spreading in your area and smoke is closing in.',
    keywords: ['wildfire', 'forest fire', 'bushfire', 'smoke', 'burning smell', 'ash', 'evacuation', 'fire nearby'],
    urgentNote:
      'If you can see flames approaching or are ordered to evacuate, leave immediately and call 112 or 101. Smoke inhalation is dangerous - if breathing becomes difficult, move away from the smoke or shelter indoors with windows shut.',
    officialSources: [ndmaSachet, indiaHelplines],
    questions: [
      { id: 'distance', label: 'How close is the fire or smoke?', type: 'choice', options: ['Seen in the far distance', 'A few streets or fields away', 'Very close - flames or thick smoke visible', 'Under control but still smouldering'] },
      { id: 'orders', label: 'Have authorities issued an evacuation order?', type: 'yesno' },
      { id: 'health', label: 'Is anyone experiencing breathing difficulty?', type: 'yesno' },
    ],
    plan: {
      now: [
        'If an evacuation order is given, leave immediately - wildfires can move faster than a person can run.',
        'If you are not yet in the fire\u2019s path, close all windows, doors, and vents to keep smoke out.',
        'Move upwind of the smoke; never assume the fire will stop at a road, river, or field.',
        'If anyone struggles to breathe, call 102 and move them to clean air.',
      ],
      next: [
        'Pack essentials only if time safely allows: documents, medicines, water, phone, chargers, some cash.',
        'Wear an N95 or similar mask if you must be outside in smoke; ordinary cloth masks do not filter smoke particles.',
        'Tell someone outside the area where you are going, and check official sources for road closures.',
        'Move livestock or warn neighbours who may not be aware, if it is safe to do so.',
      ],
      later: [
        'Do not return home until authorities declare the area safe - hot spots can reignite.',
        'Check your property for embers, damaged power lines, and contaminated water before using anything.',
        'Create defensible space: clear dry leaves, vegetation, and stored firewood away from the house.',
      ],
    },
  },
  {
    id: 'earthquake',
    categoryId: 'disasters',
    title: 'Earthquake',
    blurb: 'The ground is shaking or just did - knowing the few right actions matters more than speed.',
    keywords: ['earthquake', 'tremor', 'quake', 'shaking', 'aftershock', 'seismic', 'ground shook'],
    urgentNote:
      'During the shaking: DROP to the ground, take COVER under a sturdy table or against an inner wall, and HOLD ON until the shaking stops. Stay away from windows, mirrors, and heavy furniture. If you are outdoors, move away from buildings, power lines, and trees. Do not use lifts.',
    officialSources: [ndmaSachet, indiaHelplines],
    questions: [
      { id: 'phase', label: 'Where are you in the event?', type: 'choice', options: ['The ground is shaking right now', 'It has stopped in the last hour', 'It happened earlier; checking damage', 'I felt it but see no damage'] },
      { id: 'place', label: 'Where are you?', type: 'choice', options: ['Indoors, in a building', 'Outdoors, in the open', 'In a vehicle', 'In a high-rise building'] },
      { id: 'damage', label: 'Is there visible damage or injury?', type: 'choice', options: ['No damage I can see', 'Minor - cracked walls, fallen items', 'Serious - collapsed structures or injuries'] },
    ],
    plan: {
      now: [
        'If shaking is happening: drop, cover, and hold on - do not run outside during the shaking; falling debris is the main danger.',
        'If indoors after shaking stops: expect aftershocks, move to open ground away from buildings, and use stairs, never lifts.',
        'Check people near you for injuries before checking property.',
        'Turn off gas if you smell it (1906), and do not light matches or use lighters - gas leaks are common after quakes.',
      ],
      next: [
        'Do not enter damaged buildings; aftershocks can finish what the main shock started.',
        'Use text messages instead of calls to reach family - networks are overloaded after quakes, and brief texts get through.',
        'Follow only official sources (NDMA SACHET, local authorities) for damage assessments and relief information.',
        'If water supply is compromised, use stored or sealed water until authorities confirm safety.',
      ],
      later: [
        'Have your home\u2019s structure checked before heavy use, especially load-bearing walls and gas lines.',
        'Secure tall furniture, water heaters, and shelves to walls; keep heavy items low.',
        'Prepare a go-bag: water, medicines, documents, torch, radio, and a family meeting point plan.',
      ],
    },
  },
  {
    id: 'tsunami-warning',
    categoryId: 'disasters',
    title: 'Tsunami warning or advisory',
    blurb: 'A coastal earthquake or official alert means waves may be on the way.',
    keywords: ['tsunami', 'tidal wave', 'coastal warning', 'sea waves', 'incois', 'storm surge', 'coastal'],
    urgentNote:
      'If you are on the coast and feel strong shaking, or receive an official tsunami warning: move inland or to high ground IMMEDIATELY - do not wait to see the sea. A tsunami is a series of waves, and the first is not the largest. Follow only official alerts (INCOIS, NDMA SACHET); do not rely on social media rumours.',
    officialSources: [incoisTsunami, ndmaSachet, indiaHelplines],
    questions: [
      { id: 'alert', label: 'What is your alert level?', type: 'choice', options: ['Official tsunami warning issued', 'Official tsunami advisory issued', 'I felt strong coastal shaking, no alert seen', 'The warning has been stood down'] },
      { id: 'location', label: 'Where are you?', type: 'choice', options: ['At the shore or beach', 'In a low-lying coastal area', 'Inland or on high ground', 'In a boat or at sea'] },
      { id: 'moved', label: 'Have you moved away from the coast?', type: 'yesno' },
    ],
    plan: {
      now: [
        'On a warning: evacuate vertically (upper floors of a strong building) or horizontally (inland) immediately - natural signs like strong shaking or the sea receding mean minutes, not hours.',
        'If you are in a boat at sea, stay in deep water well offshore; do not return to port while a warning is active.',
        'Do not go to the shore to watch or film the waves - this is how most tsunami injuries happen.',
        'Take only what you can carry in seconds: people first, then phones and documents if they are at hand.',
      ],
      next: [
        'Stay at your evacuation point until authorities issue an official all-clear - waves can continue arriving for hours.',
        'Check INCOIS\u2019s official tsunami early warning page and NDMA SACHET for the current status; ignore unverified forwards.',
        'Once cleared, do not enter damaged coastal buildings; tsunamis undermine foundations.',
        'Account for family members and use text messages to conserve overloaded networks.',
      ],
      later: [
        'Learn your area\u2019s official evacuation routes and the height of safe ground near you.',
        'Register for official alert systems (SACHET) and know what a real siren or alert sounds like locally.',
        'Review your family\u2019s communication plan: an out-of-area contact and agreed meeting points save precious time.',
      ],
    },
  },
  {
    id: 'flood',
    categoryId: 'disasters',
    title: 'Flood',
    blurb: 'Rising water is entering or surrounding your home and the neighbourhood.',
    keywords: ['flood', 'flooding', 'water logging', 'waterlogging', 'rising water', 'monsoon', 'inundated', 'river'],
    urgentNote:
      'Never walk, swim, or drive through floodwater - 15 cm of moving water can knock an adult down, and 60 cm can float a car. Floodwater hides open manholes, live wires, and sewage. If water is rising in your home, move people and valuables upward and call 112 if anyone is trapped.',
    officialSources: [ndmaSachet, indiaHelplines],
    questions: [
      { id: 'level', label: 'How high is the water?', type: 'choice', options: ['Ankle-deep or less, outside only', 'Knee-deep or entering the house', 'Waist-deep or higher indoors', 'Receding now'] },
      { id: 'people', label: 'Is everyone in your household safe and together?', type: 'yesno' },
      { id: 'evacuated', label: 'Have you moved to a higher floor or safe location?', type: 'yesno' },
    ],
    plan: {
      now: [
        'Move people, then documents, medicines, and electronics to the highest level available - do not wade through moving water for belongings.',
        'Turn off electricity at the mains if the switch is safely reachable and dry; never touch electrical panels while standing in water.',
        'If trapped by rising water, get to the roof or highest point and call 112 - make yourself visible to rescuers.',
        'Drink only sealed or boiled water; floodwater contaminates everything it touches.',
      ],
      next: [
        'Do not return to a flooded area until authorities declare it safe - structures may be undermined and water electrified.',
        'Photograph everything before you clean, for insurance and relief documentation.',
        'Contact your insurer and, if applicable, register with local relief authorities for assistance.',
        'Clear sewage-contaminated items with gloves, disinfect surfaces, and discard soaked food and medicines.',
      ],
      later: [
        'Have wiring, gas, and appliances professionally inspected before full use.',
        'Consider flood barriers, raised sockets, and drainage checks if you are in a flood-prone area.',
        'Keep a small flood kit: torch, power bank, sealed water, medicines, and copies of key documents.',
      ],
    },
  },
  {
    id: 'flash-flood',
    categoryId: 'disasters',
    title: 'Flash flood',
    blurb: 'Water rose suddenly - a cloudburst, dam release, or burst drain - with little warning.',
    keywords: ['flash flood', 'cloudburst', 'sudden flood', 'heavy rain', 'swift water', 'overflow', 'drain'],
    urgentNote:
      'Flash floods give minutes, not hours. Move to high ground immediately - do not wait for official instructions if water is visibly rising around you. Never drive into water covering a road; turn around. Six inches of moving water can sweep you off your feet.',
    officialSources: [ndmaSachet, indiaHelplines],
    questions: [
      { id: 'speed', label: 'How fast is the water rising?', type: 'choice', options: ['Steadily but slowly', 'Rapidly - visible within minutes', 'Already past peak, receding', 'Water is around my vehicle or building'] },
      { id: 'position', label: 'Where are you?', type: 'choice', options: ['On high ground, safe for now', 'In a low-lying area or basement', 'In a vehicle', 'On foot in flooded streets'] },
      { id: 'escape', label: 'Is there a route to higher ground?', type: 'yesno' },
    ],
    plan: {
      now: [
        'Get to higher ground immediately - leave vehicles, shops, or basements without hesitating over belongings.',
        'If you are in a vehicle in rising water, abandon it and move up: cars float and stall within inches.',
        'Keep away from drains, riverbanks, and storm channels - flash floods arrive as a fast wall of water and debris.',
        'If trapped on a roof or high floor, call 112 and signal your location with a torch or bright cloth.',
      ],
      next: [
        'Stay on high ground until water fully recedes and officials confirm safety - flash floods often come in multiple surges.',
        'Account for everyone who was with you; report missing people to rescue teams immediately.',
        'Avoid contact with floodwater; it carries sewage, chemicals, and hidden live wires.',
        'Document damage with photos once it is safe, for insurance and relief claims.',
      ],
      later: [
        'Learn your local flood history and cloudburst-prone months; check forecasts before venturing into gorges, basements, or nullahs.',
        'Never park or camp in dry riverbeds or below drainage outflows, even in fair weather.',
        'Keep an emergency grab bag accessible at all times in flash-flood-prone areas.',
      ],
    },
  },
  {
    id: 'cyclone',
    categoryId: 'disasters',
    title: 'Cyclone',
    blurb: 'A severe cyclonic storm is approaching or making landfall near you.',
    keywords: ['cyclone', 'hurricane', 'storm', 'typhoon', 'landfall', 'coastal storm', 'high winds', 'heavy rain'],
    urgentNote:
      'Follow evacuation orders from authorities without delay. Shelter away from windows and glass; winds can turn debris into missiles. Do not go outside during the calm "eye" - violent winds return quickly from the opposite direction. Call 112 for life-threatening emergencies.',
    officialSources: [ndmaSachet, indiaHelplines],
    questions: [
      { id: 'stage', label: 'What stage is the cyclone at?', type: 'choice', options: ['Approaching - warning issued', 'Landfall happening now', 'Passed - assessing damage', 'Under watch, not yet confirmed'] },
      { id: 'shelter', label: 'Where are you sheltering?', type: 'choice', options: ['At home, prepared', 'At a designated relief shelter', 'In an unprepared building', 'In a vehicle or outdoors'] },
      { id: 'supplies', label: 'Do you have water, food, torch, and charged phone?', type: 'yesno' },
    ],
    plan: {
      now: [
        'If told to evacuate, go now to the designated shelter or inland location - last-minute evacuation is far more dangerous.',
        'If sheltering at home: stay in an interior room on the lowest floor, away from windows and glass doors.',
        'Fill containers with water and charge phones while power lasts; outages typically follow landfall within hours.',
        'Keep away from doors and windows even if they look intact - pressure changes can shatter them.',
      ],
      next: [
        'Wait for the official all-clear before leaving shelter; downed power lines and unstable structures are the main post-cyclone killers.',
        'Treat all fallen wires as live; report them - do not walk through water near them.',
        'Check on neighbours, especially elderly and disabled people, once it is safe to move.',
        'Photograph damage for insurance, and register with relief authorities if your home is uninhabitable.',
      ],
      later: [
        'Have your home\u2019s roof, wiring, and water supply professionally checked before resuming normal use.',
        'Trim trees and secure loose items around your property before each cyclone season.',
        'Know your official evacuation shelter and route; keep a go-bag ready from May to the end of the season.',
      ],
    },
  },
  {
    id: 'severe-storm',
    categoryId: 'disasters',
    title: 'Severe storm',
    blurb: 'Violent wind, hail, or torrential rain is causing damage around you.',
    keywords: ['storm', 'severe weather', 'high winds', 'hail', 'thunderstorm', 'gale', 'heavy rain', 'wind damage'],
    urgentNote:
      'Stay indoors and away from windows - flying debris causes most storm injuries. Do not shelter under tall trees or near power lines. If someone is injured or a structure is failing, call 112.',
    officialSources: [ndmaSachet, indiaHelplines],
    questions: [
      { id: 'impact', label: 'What is the storm doing right now?', type: 'choice', options: ['Raging outside, no damage yet', 'Breaking things - glass, roofs, trees', 'Passing or passed, checking damage', 'Ongoing with power outage'] },
      { id: 'place', label: 'Where are you?', type: 'choice', options: ['Indoors in a solid building', 'In a vehicle', 'Outdoors or in a temporary structure', 'In a mobile or fragile home'] },
      { id: 'utility', label: 'Is power or water affected?', type: 'yesno' },
    ],
    plan: {
      now: [
        'Move to an interior room away from windows; close doors to unoccupied parts of the building.',
        'If you are in a vehicle, pull over safely away from trees, hoardings, and power lines, and stay inside.',
        'Unplug sensitive electronics before the storm peaks if you still have time; surges follow lightning and outages.',
        'If anyone is hurt or a structure is failing, call 112 and move everyone to the safest part of the building.',
      ],
      next: [
        'Wait 30 minutes after the last thunder before going out - storms often return.',
        'Do not touch fallen tree limbs near power lines; report them to the electricity board and keep others away.',
        'Photograph any damage (roof, glass, vehicles) for insurance before temporary repairs.',
        'Check on neighbours and report blocked roads or downed lines to local authorities.',
      ],
      later: [
        'Fix what the storm exposed: loose roofing, unsecured hoardings, and overhanging branches.',
        'Keep a basic storm kit ready: torch, batteries, power bank, and sealed water.',
        'Learn how your area receives official weather warnings and enable them on your phone.',
      ],
    },
  },
  {
    id: 'storm-surge',
    categoryId: 'disasters',
    title: 'Storm surge and coastal high waves',
    blurb: 'The sea is being pushed onshore - abnormal waves and rapid coastal flooding.',
    keywords: ['storm surge', 'high waves', 'coastal flooding', 'tide', 'sea waves', 'coastal warning', 'swell'],
    urgentNote:
      'Storm surges raise sea level suddenly and can flood areas far inland. If you are in a low-lying coastal area under a surge warning, move inland or to higher floors immediately. Never sightsee near the shore during high-wave warnings - waves can sweep people off rocks and promenades.',
    officialSources: [incoisTsunami, ndmaSachet, indiaHelplines],
    questions: [
      { id: 'status', label: 'What is happening at the coast?', type: 'choice', options: ['Official high-wave or surge warning', 'Water already entering streets', 'Waves overtopping but receding', 'Passed; assessing damage'] },
      { id: 'place', label: 'Where are you?', type: 'choice', options: ['Low-lying coastal area', 'Upper floor of a strong building', 'Inland and safe', 'At sea or on a vessel'] },
      { id: 'warning', label: 'Have authorities issued evacuation advice?', type: 'yesno' },
    ],
    plan: {
      now: [
        'If a surge warning is active and you are in a low-lying area, move inland or vertically to strong upper floors now.',
        'Keep clear of the shoreline entirely - do not go to watch, photograph, or recover boats.',
        'If at sea, stay in deep water away from the coast, where surge effects are smaller.',
        'Call 112 immediately if anyone is swept into the water; do not attempt a rescue in high surf without flotation.',
      ],
      next: [
        'Wait for the official all-clear; surges often bring several high-tide cycles of flooding.',
        'Do not enter floodwater near the coast - it hides debris, drainage hazards, and contamination.',
        'Photograph damage for claims, and register with local relief authorities if displaced.',
        'Check coastal structures (sea walls, jetties, foundations) before using damaged buildings.',
      ],
      later: [
        'Know your area\u2019s surge history and safe elevation; this determines how much time you will have next time.',
        'Follow official coastal warnings (INCOIS, NDMA SACHET) routinely if you live or work near the sea.',
        'Prepare a coastal go-bag and agree a family rendezvous point on high ground.',
      ],
    },
  },
  {
    id: 'landslide',
    categoryId: 'disasters',
    title: 'Landslide',
    blurb: 'A hillside is moving - mud, rock, or debris is sliding downhill toward people and homes.',
    keywords: ['landslide', 'mudslide', 'mudslide', 'slope failure', 'rockfall', 'debris flow', 'hillside', 'avalanche of mud'],
    urgentNote:
      'If you see a slope beginning to move - new cracks, tilting trees, bulging ground - leave the area horizontally across the slope, not downhill. If debris is already flowing, move up and away from its path. Call 112 if anyone is buried or trapped.',
    officialSources: [ndmaSachet, indiaHelplines],
    questions: [
      { id: 'state', label: 'What is the slope doing?', type: 'choice', options: ['Warning signs (cracks, leaning trees, bulging)', 'Actively sliding now', 'Already slid, area unstable', 'Slid in the past; checking safety'] },
      { id: 'position', label: 'Where are you relative to the slide?', type: 'choice', options: ['Above it', 'Below it, in the possible path', 'At the side, out of the path', 'Inside a building affected by it'] },
      { id: 'buried', label: 'Is anyone trapped or buried?', type: 'yesno' },
    ],
    plan: {
      now: [
        'Evacuate sideways out of the slide\u2019s path - downhill escape routes can funnel you into the debris flow.',
        'Listen for unusual sounds: cracking trees, boulders knocking, or a growing rumble mean it is accelerating.',
        'If anyone is buried, do not dig blindly - call 112 and mark the location for trained rescuers.',
        'Keep away from the slide edge; slopes often fail again in the same place.',
      ],
      next: [
        'Do not return until geologists or officials declare the slope stable; secondary slides are common after rain.',
        'Report the slide to local authorities even if no one was hurt - it informs warnings for settlements below.',
        'Check roads before travelling: landslides often cut routes and leave unstable overhangs.',
        'Photograph damage for insurance and relief registration.',
      ],
      later: [
        'Watch the warning signs after heavy rain: fresh cracks, doors sticking, or water seeping from slopes.',
        'Avoid building, cutting, or heavy loading on steep slopes without professional geotechnical advice.',
        'Plant deep-rooted vegetation on vulnerable slopes; it binds soil better than bare ground.',
      ],
    },
  },
  {
    id: 'lightning-thunderstorm',
    categoryId: 'disasters',
    title: 'Lightning or thunderstorm',
    blurb: 'Thunder is overhead - lightning is close enough to strike you.',
    keywords: ['lightning', 'thunder', 'thunderstorm', 'strike', 'electrical storm', 'storm overhead'],
    urgentNote:
      'If someone is struck, they do not carry charge - give first aid and call 102 immediately; begin CPR if they are not breathing. Seek shelter in a substantial building or a hard-topped vehicle. Never shelter under isolated trees, and stay off open water.',
    officialSources: [indiaHelplines, ndmaSachet],
    questions: [
      { id: 'position', label: 'Where are you right now?', type: 'choice', options: ['Indoors in a building', 'In a hard-topped vehicle', 'Outdoors in the open', 'Under a tree or in a temporary shelter'] },
      { id: 'timing', label: 'How close is the storm?', type: 'choice', options: ['Thunder just after lightning - directly overhead', 'Thunder a few seconds later - close', 'Rumbling in the distance', 'Passing away'] },
      { id: 'strike', label: 'Has anyone been struck or injured?', type: 'yesno' },
    ],
    plan: {
      now: [
        'Get inside a substantial building or an all-metal vehicle (not a tractor or open cart) immediately.',
        'If no shelter exists, avoid tall isolated trees, poles, and metal fences; crouch low on the balls of your feet in open ground - but keep moving to shelter as soon as you can.',
        'Once inside, stay off corded electronics, landline phones, and plumbing; lightning travels through wiring and pipes.',
        'If someone is struck: it is safe to touch them, call 102, and start CPR if they are unresponsive and not breathing.',
      ],
      next: [
        'Wait 30 minutes after the last thunder before resuming outdoor activity.',
        'If anyone was struck or shocked, seek medical assessment even if they seem fine - internal injuries can be delayed.',
        'Report fires, damaged lines, or injured people to the relevant emergency services (112, 101).',
      ],
      later: [
        'Adopt the "30-30 rule": if thunder follows lightning within 30 seconds, go inside; wait 30 minutes after the last thunder to leave.',
        'Install surge protectors for electronics and consider a lightning arrestor for buildings in open areas.',
        'Plan outdoor events and farm work around the monsoon storm season rather than through it.',
      ],
    },
  },
  {
    id: 'heatwave',
    categoryId: 'disasters',
    title: 'Heatwave',
    blurb: 'Extreme heat for days on end - dangerous for the body long before it feels dramatic.',
    keywords: ['heatwave', 'heat wave', 'extreme heat', 'hot weather', 'heat stroke', 'heatstroke', 'dehydration', 'sunstroke', 'loo'],
    urgentNote:
      'Heatstroke is a medical emergency: hot dry skin, confusion, fainting, or a body temperature above 40°C means call 102 immediately and start active cooling (shade, water on skin, fanning) while help arrives. Do not wait to "see if it passes".',
    officialSources: [ndmaSachet, indiaHelplines],
    questions: [
      { id: 'symptoms', label: 'How are you or the affected person feeling?', type: 'choice', options: ['Hot, sweaty, thirsty - manageable', 'Dizzy, headachy, nauseous', 'Confused, not sweating, very hot skin', 'Fainted or unresponsive'] },
      { id: 'vulnerable', label: 'Is a child, elderly person, or unwell person affected?', type: 'yesno' },
      { id: 'cooling', label: 'Do you have access to shade, water, and a cool space?', type: 'yesno' },
    ],
    plan: {
      now: [
        'Move to shade or the coolest available space immediately; wet the skin and use a fan - cooling is the treatment.',
        'Drink water or ORS steadily; avoid alcohol, caffeine, and very sugary drinks, which worsen dehydration.',
        'For suspected heatstroke: call 102 now and cool aggressively while waiting - every minute matters.',
        'Check on vulnerable neighbours, children, and the elderly; they deteriorate fastest and may not notice.',
      ],
      next: [
        'Rest for the remainder of the day; heat exhaustion needs hours to recover from, not minutes.',
        'Shift outdoor work, travel, and exercise to before 10 am or after 6 pm until the wave breaks.',
        'Eat lighter meals and keep drinking regularly - thirst lags behind actual dehydration.',
        'Never leave children or pets in parked vehicles, even briefly - interiors reach lethal temperatures in minutes.',
      ],
      later: [
        'Prepare for the next wave: cool clothing, ORS sachets, curtains, and a plan for the hottest hours.',
        'Learn your city or district\u2019s heat action plan alerts; many Indian cities issue colour-coded warnings.',
        'Acclimatise gradually if you must work in heat - most severe cases hit people on their first hot days.',
      ],
    },
  },
  {
    id: 'cold-wave',
    categoryId: 'disasters',
    title: 'Cold wave',
    blurb: 'Unusually severe cold for days - dangerous for the very young, the elderly, and those outdoors.',
    keywords: ['cold wave', 'coldwave', 'extreme cold', 'freezing', 'frost', 'hypothermia', 'winter emergency', 'sheen'],
    urgentNote:
      'Signs of hypothermia - shivering followed by confusion, drowsiness, or slurred speech - need urgent care: call 102, move the person to shelter, and warm them gradually with dry blankets. Do not rub the limbs or use direct high heat.',
    officialSources: [ndmaSachet, indiaHelplines],
    questions: [
      { id: 'symptoms', label: 'How is the affected person doing?', type: 'choice', options: ['Cold but shivering and alert', 'Very cold, sluggish, hard to warm', 'Confused, drowsy, or slurring', 'Exposed outdoors for hours'] },
      { id: 'shelter', label: 'Do you have adequate shelter and heating?', type: 'yesno' },
      { id: 'vulnerable', label: 'Is an infant, elderly, or unwell person affected?', type: 'yesno' },
    ],
    plan: {
      now: [
        'Layer up: several loose layers trap heat better than one thick one; cover the head, hands, and feet.',
        'Bring everyone indoors or to a warmer shelter; night temperatures fall fastest after sunset.',
        'For mild hypothermia: move to shelter, remove wet clothing, and warm gradually with dry blankets and warm (not hot) drinks.',
        'Use heaters safely - never burn coal or charcoal in closed rooms, and keep gas heaters ventilated; carbon monoxide kills quietly.',
      ],
      next: [
        'Seek medical help (102) for confusion, persistent drowsiness, or anyone not warming up - cold worsens existing illnesses.',
        'Check on elderly neighbours and people living outdoors; offer blankets or directions to night shelters.',
        'Protect water pipes and stored liquids from freezing where that is a local risk.',
        'Keep vehicles fuelled and emergency supplies at home in case travel becomes unsafe.',
      ],
      later: [
        'Prepare a winter kit before the season: blankets, warm clothing, thermos, and backup heating options.',
        'Weatherproof the home - seal drafts, insulate rooms actually used for sleeping.',
        'Know your local cold-weather shelter arrangements if housing is insecure.',
      ],
    },
  },
  {
    id: 'gas-leak',
    categoryId: 'disasters',
    title: 'Gas leakage',
    blurb: 'LPG or piped gas is leaking - a spark or flame could turn it into an explosion.',
    keywords: ['gas leak', 'lpg', 'gas leakage', 'cylinder', 'smell gas', 'gas smell', 'pipeline', 'piped gas', '1906'],
    urgentNote:
      'Do NOT switch any lights, fans, or appliances on or off, and do not light anything - a single spark can ignite the gas. Open doors and windows if safe, leave the building, and call 1906 (LPG Gas Leakage, India) or 112 from outside.',
    officialSources: [indiaHelplines],
    questions: [
      { id: 'source', label: 'What is leaking?', type: 'choice', options: ['LPG cylinder (smell of gas)', 'Piped / natural gas connection', 'Unknown source - strong smell indoors', 'Smell of gas outdoors or near a pipeline'] },
      { id: 'location', label: 'Where are you?', type: 'choice', options: ['Inside the affected building', 'Outside, already evacuated', 'In a neighbouring building', 'At the cylinder or stove right now'] },
      { id: 'ignition', label: 'Are flames, sparks, or switches on nearby?', type: 'yesno' },
    ],
    plan: {
      now: [
        'Turn off the cylinder valve or gas supply at the meter ONLY if it is safely within reach without switching anything else on or off.',
        'Do not operate electrical switches, mobile phones near the leak, doorbells, or anything that can spark; open doors and windows with your hands only.',
        'Leave the building and move others away; keep people and vehicles clear of the area.',
        'From a safe distance, call 1906 (LPG leakage) or 112; for cylinder issues also inform your distributor.',
      ],
      next: [
        'Do not re-enter until the gas company or fire service confirms the area is safe; gas can pool invisibly in low spots.',
        'Do not use the cylinder or connection again until it has been professionally checked, even if the smell fades.',
        'If anyone feels dizzy, nauseous, or faint, get them to fresh air and call 102.',
        'Report persistent outdoor smells (roadside pipelines) to the gas utility - never assume someone else has called.',
      ],
      later: [
        'Replace worn regulators, tubes, and seals; get the connection serviced rather than repaired with tape.',
        'Store cylinders upright, ventilated, and away from stoves and heat; never store spares below ground level.',
        'Make a household habit: everyone should know where the valve is and how to close it in the dark.',
      ],
    },
  },
  {
    id: 'building-collapse',
    categoryId: 'disasters',
    title: 'Building collapse',
    blurb: 'A structure has partially or fully collapsed - extreme danger of further failure.',
    keywords: ['building collapse', 'collapsed', 'structure failure', 'debris', 'rubble', 'cracked building', 'caving in'],
    urgentNote:
      'Stay well clear of the structure - secondary collapses kill rescuers and onlookers. Call 112 immediately with the exact location and the number of people trapped. Do not enter or move rubble yourself unless you are trained and it is the only option.',
    officialSources: [indiaHelplines, ndmaSachet],
    questions: [
      { id: 'extent', label: 'What has happened?', type: 'choice', options: ['Partial collapse - one section', 'Complete collapse', 'Cracking and visible structural distress, still standing', 'Collapse nearby, my building is affected'] },
      { id: 'people', label: 'Are people trapped or unaccounted for?', type: 'yesno' },
      { id: 'status', label: 'Where are you now?', type: 'choice', options: ['Safe, well away from the structure', 'In a nearby building', 'Inside the damaged structure', 'Trapped'] },
    ],
    plan: {
      now: [
        'Evacuate the area entirely - cordon distance; falling debris and secondary collapse extend further than they appear to.',
        'Call 112 with precise details: address, floors, number of people believed trapped, and visible hazards (gas smell, live wires).',
        'If you are trapped: conserve energy and phone battery, make rhythmic noise on pipes or walls at rescue times, and cover your nose against dust.',
        'Stop others from entering to "help" - untrained rescuers become the next victims.',
      ],
      next: [
        'Follow rescuers\u2019 instructions exactly; they manage hazards (gas, structure, asbestos) you cannot see.',
        'If you are in an adjoining building, be ready to evacuate on advice - foundations and walls may be compromised.',
        'Give rescuers information: last known locations of missing people, floor layouts, who is unaccounted for.',
        'Do not re-enter to retrieve belongings under any circumstances until declared safe.',
      ],
      later: [
        'Never occupy a building with visible structural damage until a qualified structural engineer certifies it.',
        'Report cracks, exposed rebar, or unauthorised construction to municipal authorities - collapses almost always have precursors.',
        'Document losses with photos for insurance, relief, and any legal follow-up.',
      ],
    },
  },
  {
    id: 'road-accident',
    categoryId: 'disasters',
    title: 'Road accident',
    blurb: 'A crash has happened - involving you, someone you know, or people who need help.',
    keywords: ['road accident', 'car crash', 'accident', 'collision', 'vehicle', 'crash', 'traffic accident', 'bike accident', 'hit'],
    urgentNote:
      'Call 112 (or 102 for an ambulance) immediately. Do not move seriously injured people unless there is fire, traffic danger, or another immediate threat - moving them can worsen spinal injuries. Protect the scene: hazard lights, warning triangle, or bystanders upstream of traffic.',
    officialSources: [indiaHelplines],
    questions: [
      { id: 'role', label: 'What is your role in this?', type: 'choice', options: ['I was in the accident', 'I witnessed it', 'A family member or friend was involved', 'I arrived at the scene after'] },
      { id: 'injuries', label: 'Are people injured?', type: 'choice', options: ['No visible injuries', 'Minor injuries, conscious', 'Serious injuries - bleeding, unconscious, trapped', 'Unclear'] },
      { id: 'danger', label: 'Is there ongoing danger (traffic, fire, fuel leak)?', type: 'yesno' },
    ],
    plan: {
      now: [
        'Call 112 (or 102 for ambulance) and give the exact location - landmarks, km stones, or a shared live location help most.',
        'Make the scene safe: switch on hazard lights, place a warning triangle or ask bystanders to flag traffic well before the crash.',
        'Do not move seriously injured people unless there is fire or immediate traffic danger; keep them still and warm.',
        'If someone is bleeding heavily, press firmly on the wound with a clean cloth; if a vehicle is on fire or leaking fuel, get everyone far away.',
      ],
      next: [
        'Stay until police arrive; leaving the scene of a serious accident can be a legal offence even for witnesses.',
        'Exchange and record details: vehicles, numbers, insurance, and photos of the scene from several angles before vehicles move.',
        'If you were involved, notify your insurer as soon as possible; get the police report number (FIR details if applicable).',
        'Witnesses: give your contact to those involved; honest accounts protect victims.',
      ],
      later: [
        'Follow up on medical checks - some internal injuries appear hours after impact; do not settle quickly with insurers.',
        'Keep records of every expense, report, and communication for insurance and legal processes.',
        'If you witnessed a serious crash, expect some emotional after-effect; it is normal and talking helps.',
      ],
    },
  },
  {
    id: 'power-outage-area',
    categoryId: 'disasters',
    title: 'Sudden power outage',
    blurb: 'Electricity has gone out without warning - across the building, street, or area.',
    keywords: ['power outage', 'power cut', 'no electricity', 'blackout', 'power failure', 'lights out', 'electricity gone', 'load shedding'],
    urgentNote:
      'If you see sparks, damaged lines, or a transformer fire, keep everyone far away and report it to the electricity board - never approach downed wires, including in water. Treat every fallen line as live.',
    officialSources: [indiaHelplines, ndmaSachet],
    questions: [
      { id: 'scope', label: 'How widespread is the outage?', type: 'choice', options: ['Only my home', 'Whole building or street', 'Wider area or neighbourhood', 'Unknown'] },
      { id: 'cause', label: 'Any sign of what caused it?', type: 'choice', options: ['No idea - it just went', 'Storm, rain, or lightning', 'Transformer or line visible damaged', 'Bills/supply issue possible'] },
      { id: 'medical', label: 'Does anyone depend on powered medical equipment?', type: 'yesno' },
    ],
    plan: {
      now: [
        'Check whether it is just your home: if neighbours have power, check your fuse box and meter before calling.',
        'If the whole street is out, report it to your electricity board\u2019s helpline or app; their status updates are usually faster than guessing.',
        'Use torches or phone lights, not candles - fires spike during outages.',
        'Keep the fridge and freezer closed; a full freezer holds temperature for roughly 24–48 hours.',
      ],
      next: [
        'Unplug sensitive electronics so a surge does not destroy them when power returns.',
        'If anyone depends on powered medical equipment, contact their supplier or 102/112 for guidance - do not wait for the power to return.',
        'If the outage follows a storm or flood, treat all downed or submerged lines as live and keep clear.',
        'Conserve phone battery: lower brightness, close background apps, and use texts to check on family.',
      ],
      later: [
        'Keep torches, a charged power bank, and some cash (ATMs and card machines fail in outages) as standard home kit.',
        'Label your fuse box so future trips are a ten-second fix, not a mystery.',
        'If outages are frequent in your area, an inverter or UPS for essentials (fridge, medical devices, router) may be worth it.',
      ],
    },
  },
];

export const situations: Situation[] = [...baseSituations, ...disasterSituations];

/** Extra phrases mapped to the keywords they should match, so queries like
 *  "house burning" or "gas smell" find the right situations. */
const searchSynonyms: Record<string, string[]> = {
  'house burning': ['fire', 'house fire', 'burning'],
  'house fire': ['fire'],
  'burning house': ['fire', 'house fire'],
  'building burning': ['fire', 'building'],
  'on fire': ['fire'],
  'caught fire': ['fire'],
  'gas smell': ['gas leak', 'lpg', 'gas leakage'],
  'smell of gas': ['gas leak', 'gas leakage'],
  'power cut': ['power outage', 'power failure', 'no electricity'],
  'power gone': ['power outage', 'no electricity'],
  'lights out': ['power outage', 'power failure'],
  'no light': ['power outage'],
  'stolen phone': ['phone', 'lost device'],
  'lost mobile': ['phone', 'mobile'],
  'wallet lost': ['wallet', 'lost'],
  'lost money': ['no money', 'cash', 'broke'],
  'no cash': ['no money', 'cash', 'broke'],
  'job loss': ['job', 'fired', 'laid off'],
  'lost job': ['job', 'fired', 'laid off'],
  'can\u2019t pay rent': ['rent', 'eviction', 'landlord'],
  'cant pay rent': ['rent', 'eviction', 'landlord'],
  'rent problem': ['rent', 'landlord'],
  'earth shaking': ['earthquake', 'tremor'],
  'building shaking': ['earthquake', 'tremor'],
  'sea waves': ['tsunami', 'coastal', 'storm surge', 'high waves'],
  'heavy rain': ['flood', 'flash flood', 'storm'],
  'water everywhere': ['flood', 'flooding', 'water logging'],
  'water in house': ['flood', 'flooding'],
  'too hot': ['heatwave', 'extreme heat', 'heat stroke'],
  'too cold': ['cold wave', 'extreme cold', 'hypothermia'],
  'snake bite': ['health', 'illness', 'sick'],
  'heart racing': ['panic attack', 'anxiety'],
  'cant breathe': ['panic attack', 'anxiety', 'illness'],
  'car crash': ['road accident', 'collision', 'accident'],
  'car accident': ['road accident', 'accident'],
  'bank fraud': ['scam', 'fraud', 'cyber', 'credit card'],
  'otp fraud': ['scam', 'fraud', 'phishing'],
  'upi fraud': ['scam', 'fraud', 'cyber'],
  'account hacked': ['hacked', 'email', 'account', 'compromised'],
  'forgot password': ['locked out', 'password', 'login'],
  'exam stress': ['exam', 'study', 'test'],
  'study problem': ['exam', 'failing', 'student'],
  'boss problem': ['boss', 'conflict', 'manager'],
  'family fight': ['family', 'conflict', 'argument'],
  'partner left': ['breakup', 'relationship', 'separation'],
  'divorce': ['breakup', 'separation', 'relationship'],
  'died': ['bad news', 'grief', 'death', 'loss'],
  'someone died': ['bad news', 'grief', 'death'],
  'feeling low': ['burnout', 'exhaustion', 'overwhelm'],
  'depressed': ['burnout', 'exhaustion', 'overwhelm'],
  'very sad': ['bad news', 'grief', 'breakup'],
  'lost documents': ['documents', 'paperwork', 'birth certificate'],
  'id card lost': ['documents', 'wallet', 'identity'],
  'stranded': ['stranded', 'no money', 'stuck'],
  'stuck abroad': ['stranded', 'abroad', 'embassy'],
  'flight delayed': ['flight', 'missed', 'airline'],
  'flight cancelled': ['flight', 'cancelled', 'airline'],
};

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s']/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
}

function expandQuery(q: string): string[] {
  const normalized = q.toLowerCase().trim();
  const terms = new Set<string>();
  for (const [phrase, keywords] of Object.entries(searchSynonyms)) {
    if (normalized.includes(phrase)) {
      keywords.forEach((k) => tokenize(k).forEach((t) => terms.add(t)));
    }
  }
  tokenize(normalized).forEach((t) => terms.add(t));
  return [...terms];
}

export function searchSituations(query: string, categoryId: string | null): Situation[] {
  const terms = expandQuery(query);
  return situations.filter((s) => {
    if (categoryId && s.categoryId !== categoryId) return false;
    if (terms.length === 0) return true;
    const haystack = tokenize(
      [s.title, s.blurb, s.keywords.join(' '), getCategory(s.categoryId).name].join(' '),
    );
    // Every required term must appear in the title/blurb/keywords; single-letter
    // and stopword-ish tokens are ignored to avoid noisy misses.
    return terms
      .filter((t) => t.length > 1)
      .every((t) => haystack.some((h) => h === t || h.startsWith(t) || t.startsWith(h)));
  });
}
