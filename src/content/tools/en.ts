import type { ToolCopy } from "../tools";

export const toolsEn: ToolCopy = {
  ui: {
    title: "Free calculators",
    others: "Other calculators",
    note: "The numbers are an example; type over them. Everything is worked out in your browser: what you type is not sent or saved.",
    clear: "Clear the example",
    remove: "Remove",
    copy: "Copy the result",
    copied: "Copied",
    how: "How it's worked out",
    faq: "Questions",
    read: "Read more",
  },
  split: {
    meta: { title: "Split expenses calculator: who owes who? · Orti", description: "Free online calculator for group expenses. Type who paid what and see who owes whom, with few payments. No sign-up, works in your browser." },
    name: "Split expenses calculator",
    card: "Several expenses, several people: who pays whom, and how much.",
    title: "Split expenses calculator",
    lead: "Type who paid for what. The calculator works out each person's share and tells you who owes whom. No sign-up.",
    f: {
      people: "People", name: "Name", person: "Person {n}", addPerson: "Add a person",
      expenses: "Expenses", what: "What for", amount: "Amount", paidBy: "Paid by", sharedBy: "Shared by", addExpense: "Add an expense",
      result: "Who pays whom", pay: "{from} pays {to} {amount}", even: "Nobody owes anybody.", total: "Total", paid: "Paid", share: "Share",
      example: ["Hotel", "Groceries", "Taxi"],
    },
    how: [
      { title: "Each expense is divided", text: "An expense is split equally between the people ticked under it. If someone wasn't there, untick them and they pay nothing for it." },
      { title: "Paid minus share", text: "For each person, the calculator takes what they paid and subtracts their share. Above zero, they get money back; below zero, they owe." },
      { title: "Few payments", text: "Whoever owes the most pays whoever is owed the most, and so on. There is always at least one payment fewer than there are people." },
    ],
    faq: [
      { q: "Do I need an account?", a: "No. The calculator is free and opens in the browser, with nothing to install." },
      { q: "Is the list saved?", a: "No. When you close or reload the page, the list is gone. Copy the result and send it to the group first." },
      { q: "What if we paid in different currencies?", a: "Convert everything to one currency before typing it in; the calculator adds the numbers up as they are. In the Orti app you can enter each expense in the currency you paid in." },
      { q: "What if new expenses keep coming?", a: "Then a list everyone can add to is easier. In the Orti app, whoever pays adds the expense, it works offline too, and the first 3 groups you create are free." },
    ],
  },
  rent: {
    meta: { title: "Rent split calculator by room size or income · Orti", description: "Split rent by room size, or split rent and bills based on income. Handles shared rooms and common space. Free, no sign-up, works in your browser." },
    name: "Rent split calculator",
    card: "Split rent by room size, or rent and bills based on income.",
    title: "Rent split calculator: by room size or by income",
    lead: "Unequal rooms, or unequal salaries? Enter the rent, choose what to go by, and see what each person pays.",
    f: {
      modes: ["By room size", "By income"], total: "Rent and bills per month", rooms: "Rooms", room: "Room {n}", size: "Size (sq ft or m²)", heads: "People", addRoom: "Add a room",
      shared: "Part of the rent for shared space (%)", sharedHint: "Kitchen, living room, bathroom: this part is split by head, the rest by room size.",
      people: "People", person: "Person {n}", income: "Income per month", addPerson: "Add a person", name: "Name", roomName: "Name", result: "Who pays what", each: "{amount} per person",
      example: { total: "1500", incomes: ["3000", "2000"] },
    },
    how: [
      { title: "By room size", text: "The part for shared space is divided by the number of people in the home. The rest goes to the rooms by size: a room twice as big carries twice as much of it." },
      { title: "Two people in one room", text: "Set the number of people for that room to 2. The room's share stays one room's share, but both of them count for the shared space." },
      { title: "By income", text: "Each person's income is divided by everyone's income together. Whoever earns 60% of the total pays 60% of the rent and bills." },
    ],
    faq: [
      { q: "Which is fairer, room size or income?", a: "Between flatmates, room size is easier to agree on, because nobody has to say what they earn. Couples and close friends with very different salaries often prefer income. Decide together before anyone picks a room." },
      { q: "How much of the rent is shared space?", a: "There's no fixed rule. Half is a starting point; if the living room is large and the bedrooms are small, go higher." },
      { q: "Should we use income before or after tax?", a: "Either works, as long as everyone uses the same one. Take-home pay is closer to what each person can actually spend." },
      { q: "Can we split the bills the same way?", a: "Yes. Add them to the total, or work them out separately: many homes split the rent by room and electricity, water and internet equally." },
    ],
  },
  fuel: {
    meta: { title: "Gas split calculator: fuel cost per person · Orti", description: "Work out the gas or petrol for a road trip and split it between the people in the car, tolls included. Miles or km, mpg or L/100 km. No sign-up." },
    name: "Gas split calculator",
    card: "Gas or petrol and tolls for a drive, per person.",
    title: "Gas split calculator for road trips",
    lead: "Distance, mileage and the price at the pump: see what the drive costs and what each person pays. Petrol in litres works too.",
    f: {
      units: [
        { id: "us", label: "US", distance: "Distance (miles)", consumption: "Mileage (mpg)", price: "Gas price per gallon", volume: "gal", example: ["300", "30", "3.50"] },
        { id: "uk", label: "UK", distance: "Distance (miles)", consumption: "Mileage (UK mpg)", price: "Petrol price per litre", volume: "L", example: ["200", "45", "1.45"] },
        { id: "metric", label: "Metric", distance: "Distance (km)", consumption: "Consumption (L/100 km)", price: "Fuel price per litre", volume: "L", example: ["450", "7", "1.80"] },
      ],
      unitLabel: "Units", extras: "Tolls and parking", people: "People in the car, driver included", round: "There and back (double the distance)", driver: "The driver pays a share too",
      result: "Per person", used: "Fuel", fuelCost: "Fuel cost", total: "Total", text: "Fuel {fuel}, tolls and parking {extras}, total {total}. Per person: {each}.",
    },
    how: [
      { title: "Fuel for the drive", text: "In miles per gallon, distance divided by mileage gives the gallons. In litres per 100 km, distance times consumption divided by 100 gives the litres." },
      { title: "Fuel cost plus tolls", text: "The fuel is multiplied by the price at the pump. Tolls and parking are added on top." },
      { title: "Divided by who pays", text: "The total is split equally between the people in the car. If the driver is let off, it is split between the passengers only." },
    ],
    faq: [
      { q: "Should the driver pay for gas?", a: "That's up to the group. Some leave the driver out because the car wears too; others split it between everyone. Settle it before the first tank." },
      { q: "Where do I find my car's mileage?", a: "Most cars show an average on the dashboard. Or fill the tank twice: divide the miles in between by the gallons of the second fill." },
      { q: "What if someone rides only one way?", a: "Work out each way separately, with the number of people who were in the car that way." },
    ],
  },
};
