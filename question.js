const questions = [

  // ==========================
  // GRAMMAR (1-10)
  // Progressive: A1 → C1
  // ==========================

  {
    id: 1,
    section: "Grammar",
    question: "There _____ a cat under the table.",
    options: ["is", "are", "be", "am"],
    answer: 0
  },
  {
    id: 2,
    section: "Grammar",
    question: "I _____ my homework when the lights went out.",
    options: ["did", "was doing", "have done", "do"],
    answer: 1
  },
  {
    id: 3,
    section: "Grammar",
    question: "By the time she arrived, we _____ for over an hour.",
    options: ["waited", "have waited", "had been waiting", "were waiting"],
    answer: 2
  },
  {
    id: 4,
    section: "Grammar",
    question: "If I _____ you, I would accept the job offer immediately.",
    options: ["am", "was", "were", "had been"],
    answer: 2
  },
  {
    id: 5,
    section: "Grammar",
    question: "Not only _____ the deadline, but the team also exceeded all quality targets.",
    options: ["they met", "did they meet", "met they", "they did meet"],
    answer: 1
  },
  {
    id: 6,
    section: "Grammar",
    question: "The proposal _____ by the board before it was sent to investors.",
    options: ["had been thoroughly revised", "thoroughly revised", "has been thoroughly revised", "was thoroughly revise"],
    answer: 0
  },
  {
    id: 7,
    section: "Grammar",
    question: "She suggested _____ the contract before signing, given the unusual terms.",
    options: ["to review", "reviewed", "having reviewed", "reviewing"],
    answer: 3
  },
  {
    id: 8,
    section: "Grammar",
    question: "Were the data _____ more carefully, the researchers might have drawn different conclusions.",
    options: ["analyzed", "to be analyzed", "analyzing", "have analyzed"],
    answer: 0
  },
  {
    id: 9,
    section: "Grammar",
    question: "The committee remains divided, with members _____ over both the timeline and the allocation of resources.",
    options: ["disagree", "to disagree", "having disagreed", "disagreeing"],
    answer: 3
  },
  {
    id: 10,
    section: "Grammar",
    question: "Hardly _____ the presentation when a board member challenged the core assumptions of the study.",
    options: ["had she begun", "she had begun", "did she begin", "she began"],
    answer: 0
  },

  // ==========================
  // VOCABULARY (11-18)
  // Progressive: A2 → C1
  // ==========================

  {
    id: 11,
    section: "Vocabulary",
    question: "The opposite of 'ancient' is:",
    options: ["modern", "large", "quiet", "heavy"],
    answer: 0
  },
  {
    id: 12,
    section: "Vocabulary",
    question: "The meeting was _____ until next Thursday due to the manager's absence.",
    options: ["cancelled", "postponed", "prevented", "removed"],
    answer: 1
  },
  {
    id: 13,
    section: "Vocabulary",
    question: "'Ambiguous' most closely means:",
    options: ["straightforward", "open to more than one interpretation", "completely wrong", "highly technical"],
    answer: 1
  },
  {
    id: 14,
    section: "Vocabulary",
    question: "The scientist's _____ discovery reshaped our understanding of how memory is formed.",
    options: ["groundbreaking", "superficial", "redundant", "predictable"],
    answer: 0
  },
  {
    id: 15,
    section: "Vocabulary",
    question: "Her _____ attitude during negotiations made it impossible to reach a compromise.",
    options: ["flexible", "conciliatory", "intransigent", "diplomatic"],
    answer: 2
  },
  {
    id: 16,
    section: "Vocabulary",
    question: "The new policy was met with widespread _____, particularly from groups who felt their concerns had been ignored.",
    options: ["acclaim", "indifference", "dissent", "compliance"],
    answer: 2
  },
  {
    id: 17,
    section: "Vocabulary",
    question: "The economic recovery was _____ by a series of supply chain disruptions that no analyst had anticipated.",
    options: ["accelerated", "hampered", "sustained", "celebrated"],
    answer: 1
  },
  {
    id: 18,
    section: "Vocabulary",
    question: "The author's latest novel is a _____ examination of identity, belonging, and the price of assimilation.",
    options: ["cursory", "scathing", "nuanced", "redundant"],
    answer: 2
  },

  // ==========================
  // READING (19-27)
  // Two dense texts, 4-5 questions each
  // ==========================

  // --- Text A: The Four-Day Workweek ---
  {
    id: 19,
    section: "Reading",
    readingText: `The Four-Day Workweek: Productivity Myth or Proven Model?

For much of the twentieth century, the five-day, forty-hour workweek was considered an immutable feature of modern economies. Its origins trace back to labor movements of the 1920s and Henry Ford's decision to reduce factory shifts — not out of generosity, but because he observed that overworked employees made more errors and that well-rested workers were more productive. Nearly a century later, a growing number of organizations are revisiting that assumption and asking whether a four-day week might yield similar gains in an era of knowledge work.

Pilot programs in Iceland between 2015 and 2019 tested the concept across hospitals, schools, and government offices — sectors not typically associated with flexible scheduling. The results, analyzed by researchers from the UK think tank Autonomy, were striking: productivity either held steady or improved in the vast majority of participating workplaces, while employee reports of burnout fell sharply. Similar trials in Japan, New Zealand, and Portugal produced comparable outcomes, leading several large companies to adopt the model permanently.

Critics, however, are not fully convinced. Economists warn that aggregate productivity figures can mask deep inequalities — workers in client-facing or shift-based roles often cannot simply compress their hours without passing additional strain onto colleagues. There are also concerns about how performance is measured: in knowledge industries, "output" is notoriously difficult to quantify, and short-term gains in employee satisfaction may not translate into sustained competitive advantage.

What seems clear is that the debate is no longer purely theoretical. Governments in Belgium and Spain have introduced legislation supporting voluntary shorter weeks, and the topic has entered mainstream political discourse in a way that would have seemed radical a decade ago. Whether the four-day workweek becomes the norm or remains a niche experiment may depend less on evidence — of which there is now a reasonable amount — and more on the willingness of organizations to fundamentally rethink what they mean by work.`,
    question: "According to the text, why did Henry Ford originally reduce factory shifts?",
    options: [
      "He wanted to improve worker morale as a gesture of goodwill",
      "He was responding to pressure from labor unions",
      "He noticed that overworked employees made more mistakes",
      "He needed to cut costs during an economic downturn"
    ],
    answer: 2
  },
  {
    id: 20,
    section: "Reading",
    readingText: `The Four-Day Workweek: Productivity Myth or Proven Model?

For much of the twentieth century, the five-day, forty-hour workweek was considered an immutable feature of modern economies. Its origins trace back to labor movements of the 1920s and Henry Ford's decision to reduce factory shifts — not out of generosity, but because he observed that overworked employees made more errors and that well-rested workers were more productive. Nearly a century later, a growing number of organizations are revisiting that assumption and asking whether a four-day week might yield similar gains in an era of knowledge work.

Pilot programs in Iceland between 2015 and 2019 tested the concept across hospitals, schools, and government offices — sectors not typically associated with flexible scheduling. The results, analyzed by researchers from the UK think tank Autonomy, were striking: productivity either held steady or improved in the vast majority of participating workplaces, while employee reports of burnout fell sharply. Similar trials in Japan, New Zealand, and Portugal produced comparable outcomes, leading several large companies to adopt the model permanently.

Critics, however, are not fully convinced. Economists warn that aggregate productivity figures can mask deep inequalities — workers in client-facing or shift-based roles often cannot simply compress their hours without passing additional strain onto colleagues. There are also concerns about how performance is measured: in knowledge industries, "output" is notoriously difficult to quantify, and short-term gains in employee satisfaction may not translate into sustained competitive advantage.

What seems clear is that the debate is no longer purely theoretical. Governments in Belgium and Spain have introduced legislation supporting voluntary shorter weeks, and the topic has entered mainstream political discourse in a way that would have seemed radical a decade ago. Whether the four-day workweek becomes the norm or remains a niche experiment may depend less on evidence — of which there is now a reasonable amount — and more on the willingness of organizations to fundamentally rethink what they mean by work.`,
    question: "What concern do economists raise about the four-day workweek results?",
    options: [
      "That the trials were conducted in countries with unusual labor laws",
      "That overall productivity figures may hide inequalities among different worker types",
      "That employee satisfaction is unrelated to productivity",
      "That the model only works in government sectors"
    ],
    answer: 1
  },
  {
    id: 21,
    section: "Reading",
    readingText: `The Four-Day Workweek: Productivity Myth or Proven Model?

For much of the twentieth century, the five-day, forty-hour workweek was considered an immutable feature of modern economies. Its origins trace back to labor movements of the 1920s and Henry Ford's decision to reduce factory shifts — not out of generosity, but because he observed that overworked employees made more errors and that well-rested workers were more productive. Nearly a century later, a growing number of organizations are revisiting that assumption and asking whether a four-day week might yield similar gains in an era of knowledge work.

Pilot programs in Iceland between 2015 and 2019 tested the concept across hospitals, schools, and government offices — sectors not typically associated with flexible scheduling. The results, analyzed by researchers from the UK think tank Autonomy, were striking: productivity either held steady or improved in the vast majority of participating workplaces, while employee reports of burnout fell sharply. Similar trials in Japan, New Zealand, and Portugal produced comparable outcomes, leading several large companies to adopt the model permanently.

Critics, however, are not fully convinced. Economists warn that aggregate productivity figures can mask deep inequalities — workers in client-facing or shift-based roles often cannot simply compress their hours without passing additional strain onto colleagues. There are also concerns about how performance is measured: in knowledge industries, "output" is notoriously difficult to quantify, and short-term gains in employee satisfaction may not translate into sustained competitive advantage.

What seems clear is that the debate is no longer purely theoretical. Governments in Belgium and Spain have introduced legislation supporting voluntary shorter weeks, and the topic has entered mainstream political discourse in a way that would have seemed radical a decade ago. Whether the four-day workweek becomes the norm or remains a niche experiment may depend less on evidence — of which there is now a reasonable amount — and more on the willingness of organizations to fundamentally rethink what they mean by work.`,
    question: "The word 'immutable' in the first paragraph most likely means:",
    options: [
      "widely accepted but disputed",
      "impossible to change",
      "recently established",
      "economically inefficient"
    ],
    answer: 1
  },
  {
    id: 22,
    section: "Reading",
    readingText: `The Four-Day Workweek: Productivity Myth or Proven Model?

For much of the twentieth century, the five-day, forty-hour workweek was considered an immutable feature of modern economies. Its origins trace back to labor movements of the 1920s and Henry Ford's decision to reduce factory shifts — not out of generosity, but because he observed that overworked employees made more errors and that well-rested workers were more productive. Nearly a century later, a growing number of organizations are revisiting that assumption and asking whether a four-day week might yield similar gains in an era of knowledge work.

Pilot programs in Iceland between 2015 and 2019 tested the concept across hospitals, schools, and government offices — sectors not typically associated with flexible scheduling. The results, analyzed by researchers from the UK think tank Autonomy, were striking: productivity either held steady or improved in the vast majority of participating workplaces, while employee reports of burnout fell sharply. Similar trials in Japan, New Zealand, and Portugal produced comparable outcomes, leading several large companies to adopt the model permanently.

Critics, however, are not fully convinced. Economists warn that aggregate productivity figures can mask deep inequalities — workers in client-facing or shift-based roles often cannot simply compress their hours without passing additional strain onto colleagues. There are also concerns about how performance is measured: in knowledge industries, "output" is notoriously difficult to quantify, and short-term gains in employee satisfaction may not translate into sustained competitive advantage.

What seems clear is that the debate is no longer purely theoretical. Governments in Belgium and Spain have introduced legislation supporting voluntary shorter weeks, and the topic has entered mainstream political discourse in a way that would have seemed radical a decade ago. Whether the four-day workweek becomes the norm or remains a niche experiment may depend less on evidence — of which there is now a reasonable amount — and more on the willingness of organizations to fundamentally rethink what they mean by work.`,
    question: "What does the author suggest is the main obstacle to wider adoption of the four-day workweek?",
    options: [
      "A lack of sufficient research or pilot data",
      "Opposition from employees who prefer longer hours",
      "The unwillingness of organizations to change their concept of work",
      "Legal barriers in most countries"
    ],
    answer: 2
  },

  // --- Text B: Urban Heat Islands ---
  {
    id: 23,
    section: "Reading",
    readingText: `The Urban Heat Island Effect: Cities as Climate Amplifiers

Cities are, by design, thermal anomalies. The concentration of dark asphalt, concrete surfaces, and heat-emitting machinery means that urban centers routinely record temperatures three to five degrees Celsius higher than the surrounding rural areas — a phenomenon known as the urban heat island (UHI) effect. In extreme cases, particularly in dense megacities like Tokyo, Phoenix, or Lagos, the differential can exceed eight degrees on calm, clear summer nights when heat trapped during the day radiates back from hard surfaces.

The consequences are not merely uncomfortable. Public health researchers have documented a consistent correlation between prolonged urban heat exposure and increased rates of cardiovascular and respiratory illness, particularly among the elderly and those without access to air conditioning. During the 2003 European heatwave, an estimated 70,000 excess deaths were recorded across the continent, with urban populations disproportionately affected. More recent studies suggest that climate change is compounding the UHI effect: as global temperatures rise, the baseline from which cities deviate upward also rises, amplifying the health risks.

Urban planners and climate scientists have proposed a range of interventions. Green roofs — rooftop gardens covered in vegetation — can reduce surface temperatures by absorbing solar radiation and releasing moisture through evapotranspiration. Increasing urban tree canopy coverage has shown measurable cooling effects, with some studies suggesting a single mature tree can provide the equivalent cooling of ten room-sized air conditioning units operating for twenty hours. Light-colored or reflective pavement materials, sometimes called "cool pavements," reduce the amount of solar energy absorbed by road surfaces.

Yet implementation remains uneven. Wealthier neighborhoods tend to have more green space and tree canopy, meaning the benefits of mitigation strategies often bypass the communities most vulnerable to heat stress. Without deliberate equity-focused policy, urban greening risks becoming another amenity distributed along existing lines of socioeconomic privilege.`,
    question: "What is the urban heat island effect, as described in the text?",
    options: [
      "A policy to reduce carbon emissions in city centers",
      "The tendency of cities to be significantly warmer than surrounding rural areas",
      "A natural phenomenon caused by nearby bodies of water",
      "The effect of air pollution on city temperatures"
    ],
    answer: 1
  },
  {
    id: 24,
    section: "Reading",
    readingText: `The Urban Heat Island Effect: Cities as Climate Amplifiers

Cities are, by design, thermal anomalies. The concentration of dark asphalt, concrete surfaces, and heat-emitting machinery means that urban centers routinely record temperatures three to five degrees Celsius higher than the surrounding rural areas — a phenomenon known as the urban heat island (UHI) effect. In extreme cases, particularly in dense megacities like Tokyo, Phoenix, or Lagos, the differential can exceed eight degrees on calm, clear summer nights when heat trapped during the day radiates back from hard surfaces.

The consequences are not merely uncomfortable. Public health researchers have documented a consistent correlation between prolonged urban heat exposure and increased rates of cardiovascular and respiratory illness, particularly among the elderly and those without access to air conditioning. During the 2003 European heatwave, an estimated 70,000 excess deaths were recorded across the continent, with urban populations disproportionately affected. More recent studies suggest that climate change is compounding the UHI effect: as global temperatures rise, the baseline from which cities deviate upward also rises, amplifying the health risks.

Urban planners and climate scientists have proposed a range of interventions. Green roofs — rooftop gardens covered in vegetation — can reduce surface temperatures by absorbing solar radiation and releasing moisture through evapotranspiration. Increasing urban tree canopy coverage has shown measurable cooling effects, with some studies suggesting a single mature tree can provide the equivalent cooling of ten room-sized air conditioning units operating for twenty hours. Light-colored or reflective pavement materials, sometimes called "cool pavements," reduce the amount of solar energy absorbed by road surfaces.

Yet implementation remains uneven. Wealthier neighborhoods tend to have more green space and tree canopy, meaning the benefits of mitigation strategies often bypass the communities most vulnerable to heat stress. Without deliberate equity-focused policy, urban greening risks becoming another amenity distributed along existing lines of socioeconomic privilege.`,
    question: "According to the text, how does climate change interact with the urban heat island effect?",
    options: [
      "It reduces the differential between urban and rural temperatures",
      "It has no significant interaction with the UHI effect",
      "It raises the baseline temperature, making urban heat even more extreme",
      "It causes more rainfall in cities, partially offsetting the effect"
    ],
    answer: 2
  },
  {
    id: 25,
    section: "Reading",
    readingText: `The Urban Heat Island Effect: Cities as Climate Amplifiers

Cities are, by design, thermal anomalies. The concentration of dark asphalt, concrete surfaces, and heat-emitting machinery means that urban centers routinely record temperatures three to five degrees Celsius higher than the surrounding rural areas — a phenomenon known as the urban heat island (UHI) effect. In extreme cases, particularly in dense megacities like Tokyo, Phoenix, or Lagos, the differential can exceed eight degrees on calm, clear summer nights when heat trapped during the day radiates back from hard surfaces.

The consequences are not merely uncomfortable. Public health researchers have documented a consistent correlation between prolonged urban heat exposure and increased rates of cardiovascular and respiratory illness, particularly among the elderly and those without access to air conditioning. During the 2003 European heatwave, an estimated 70,000 excess deaths were recorded across the continent, with urban populations disproportionately affected. More recent studies suggest that climate change is compounding the UHI effect: as global temperatures rise, the baseline from which cities deviate upward also rises, amplifying the health risks.

Urban planners and climate scientists have proposed a range of interventions. Green roofs — rooftop gardens covered in vegetation — can reduce surface temperatures by absorbing solar radiation and releasing moisture through evapotranspiration. Increasing urban tree canopy coverage has shown measurable cooling effects, with some studies suggesting a single mature tree can provide the equivalent cooling of ten room-sized air conditioning units operating for twenty hours. Light-colored or reflective pavement materials, sometimes called "cool pavements," reduce the amount of solar energy absorbed by road surfaces.

Yet implementation remains uneven. Wealthier neighborhoods tend to have more green space and tree canopy, meaning the benefits of mitigation strategies often bypass the communities most vulnerable to heat stress. Without deliberate equity-focused policy, urban greening risks becoming another amenity distributed along existing lines of socioeconomic privilege.`,
    question: "What concern does the author raise in the final paragraph?",
    options: [
      "That green roofs are too expensive to build at scale",
      "That urban greening solutions may primarily benefit wealthier areas",
      "That trees are ineffective at reducing urban temperatures",
      "That governments are not funding climate research adequately"
    ],
    answer: 1
  },
  {
    id: 26,
    section: "Reading",
    readingText: `The Urban Heat Island Effect: Cities as Climate Amplifiers

Cities are, by design, thermal anomalies. The concentration of dark asphalt, concrete surfaces, and heat-emitting machinery means that urban centers routinely record temperatures three to five degrees Celsius higher than the surrounding rural areas — a phenomenon known as the urban heat island (UHI) effect. In extreme cases, particularly in dense megacities like Tokyo, Phoenix, or Lagos, the differential can exceed eight degrees on calm, clear summer nights when heat trapped during the day radiates back from hard surfaces.

The consequences are not merely uncomfortable. Public health researchers have documented a consistent correlation between prolonged urban heat exposure and increased rates of cardiovascular and respiratory illness, particularly among the elderly and those without access to air conditioning. During the 2003 European heatwave, an estimated 70,000 excess deaths were recorded across the continent, with urban populations disproportionately affected. More recent studies suggest that climate change is compounding the UHI effect: as global temperatures rise, the baseline from which cities deviate upward also rises, amplifying the health risks.

Urban planners and climate scientists have proposed a range of interventions. Green roofs — rooftop gardens covered in vegetation — can reduce surface temperatures by absorbing solar radiation and releasing moisture through evapotranspiration. Increasing urban tree canopy coverage has shown measurable cooling effects, with some studies suggesting a single mature tree can provide the equivalent cooling of ten room-sized air conditioning units operating for twenty hours. Light-colored or reflective pavement materials, sometimes called "cool pavements," reduce the amount of solar energy absorbed by road surfaces.

Yet implementation remains uneven. Wealthier neighborhoods tend to have more green space and tree canopy, meaning the benefits of mitigation strategies often bypass the communities most vulnerable to heat stress. Without deliberate equity-focused policy, urban greening risks becoming another amenity distributed along existing lines of socioeconomic privilege.`,
    question: "The phrase 'thermal anomalies' in the opening sentence suggests that cities:",
    options: [
      "produce unusual weather patterns such as storms",
      "are exceptions to normal temperature patterns",
      "were poorly designed from a climate perspective",
      "absorb more rainfall than rural areas"
    ],
    answer: 1
  },

  // ==========================
  // LISTENING (27-30)
  // Based on a complex academic-style monologue
  // ==========================

  {
    id: 27,
    section: "Listening",
    question: "What is the central argument of the lecture?",
    options: [
      "Sleep deprivation is primarily caused by modern technology",
      "The way we think about sleep is historically and culturally constructed, not biologically fixed",
      "Humans naturally sleep in two separate phases and should return to this pattern",
      "Artificial lighting is the main cause of sleep disorders in industrialized societies"
    ],
    answer: 1
  },
  {
    id: 28,
    section: "Listening",
    question: "What did historian Roger Ekirch discover about pre-industrial sleep?",
    options: [
      "People slept for ten or more hours in a single block",
      "Sleep was considered a sign of laziness in most cultures",
      "People commonly slept in two distinct periods separated by a wakeful interval",
      "Pre-industrial workers slept less than people do today"
    ],
    answer: 2
  },
  {
    id: 29,
    section: "Listening",
    question: "According to the speaker, what happened to segmented sleep after the Industrial Revolution?",
    options: [
      "It was medically discouraged by doctors",
      "It gradually disappeared as artificial lighting extended productive hours into the night",
      "It was replaced by napping during the day",
      "Governments introduced laws regulating working and sleeping hours"
    ],
    answer: 1
  },
  {
    id: 30,
    section: "Listening",
    question: "What does the speaker imply about people who wake up in the middle of the night?",
    options: [
      "They are likely suffering from a serious sleep disorder",
      "They should immediately consult a doctor",
      "This experience may reflect a natural sleep pattern rather than a problem",
      "It is a symptom of excessive screen time before bed"
    ],
    answer: 2
  }

];