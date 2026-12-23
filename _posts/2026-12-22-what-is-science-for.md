---
title: "What is science for, if AI does the solving?"
date: 2026-12-22
permalink: /posts/2026/12/what-is-science-for/
preview_image: /images/what-is-science-for/features.jpg
excerpt: "If AI keeps giving us useful results that nobody understands, is that still science? I think it is, but it’s on borrowed time."
tags:
  - philosophy of science
  - AI
  - interpretability
---

In November, Levent Alpöge, a mathematician at Anthropic, announced a proof of the Riemann Hypothesis that he’d found working with Claude. It came as [about 17 million lines of Lean code](https://arxiv.org/pdf/2612.08225). A computer can check every step. No person could sit down and read it.

<p align="center"><img src="/images/what-is-science-for/riemann.jpg" width="620" alt="Opening of Riemann's 1859 paper on prime numbers, printed in German"></p>
<p align="center"><em>Where it started: the opening of Riemann’s 1859 paper, from a later printing. His handwritten draft was six pages long.</em></p>

That’s an extreme case, and math isn’t technically science, a difference I’ll come back to. But the pattern is familiar. Look at the sheer volume AI produces inside any company. It’s getting harder for humans to process and understand the output.

As a scientist, I think understanding is the most important part. But the more I talk to general AI users, the less they seem to care about it. The latest buzz is about [neuralese](https://www.lesswrong.com/posts/RCYF2rW8wgusidZk7/what-is-neuralese-and-why-is-it-bad)[^neuralese] (models reasoning in representations we can’t read), [recursive self-improvement making humans irrelevant](https://techcrunch.com/2026/05/28/rsi-is-the-new-agi-and-its-just-as-hard-to-pin-down/)[^rsi], and the usual research funding getting chopped and replaced by AI companies’ charities with their own research objectives. It’s creating the sentiment that humans exist to help the AIs, rather than the other way around.

## What’s the point of science?

The obvious question is whether science will still need understanding. I keep landing on a different one: what is science for?

I see two purposes:

1. Science serves human curiosity.
2. Science serves human flourishing.

This is close to one of the [foundational debates in the philosophy of science](https://plato.stanford.edu/entries/scientific-realism/)[^realism]. Instrumentalists see a theory as a tool for making useful predictions. Scientific realists think it should tell us what’s really going on. The debate is usually about what theories are. My question is about what science is for, but the same tension runs through both - is it enough that something just simply works? AI turns that debate from a philosophical question into a practical one.[^preprint]

For curiosity, understanding is the whole point. For flourishing, maybe not. AI itself came out of science, and we’re still working out how to interpret it years after it became widely useful. And in general, I think most people care more about the second purpose. Think of how many times you’ve explained something scientifically fascinating and heard, “Cool, but how is that useful?”

Utility has run ahead of understanding before. Steam engines were [pumping water out of mines by 1712](https://en.wikipedia.org/wiki/Newcomen_engine)[^newcomen], more than a century before [thermodynamics explained them](https://pmc.ncbi.nlm.nih.gov/articles/PMC7516509)[^thermo]. We took [aspirin for about 70 years](https://news.vumc.org/lens/sir-john-vane-improbable-beginnings/) before anyone worked out how it relieves pain[^aspirin]. But those felt like exceptions. AI could make them the norm.

<p align="center"><img src="/images/what-is-science-for/newcomen.jpg" width="460" alt="Cutaway engraving of a Newcomen steam engine, with a boiler and cylinder driving a large rocking beam"></p>
<p align="center"><em>A Newcomen steam engine, engraved in the 1740s, about a century before thermodynamics. Wellcome Collection, public domain (cropped).</em></p>

## We’ve already done this once

Neural networks began with an assumption: that the brain computes. In 1943, [McCulloch and Pitts modeled neurons as simple logical units](https://link.springer.com/doi/10.1007/BF02478259)[^mcp]. In 1989, several researchers, including Cybenko, Funahashi, and Hornik and his colleagues, proved what’s now called the [universal approximation theorem](https://en.wikipedia.org/wiki/Universal_approximation_theorem)[^uat]: a large enough network can approximate essentially any continuous function.

<p align="center"><img src="/images/what-is-science-for/perceptron.jpg" width="460" alt="Racks of wiring and control panels of the Mark I Perceptron"></p>
<p align="center"><em>The Mark I Perceptron, an early neural network built as a physical machine. U.S. Navy photo, released 1960, public domain (cropped).</em></p>

But that result only says a good network exists. It doesn’t tell you how to find it, or what it has learned. What function turns pixels into “cat”? Nobody can write it down. We just have a network that approximates it well enough to use.

So whole fields have grown up around looking inside. [Mechanistic interpretability](https://arxiv.org/abs/2404.14082)[^mechinterp] tries to reverse-engineer the computation inside a network. [Functional approaches](https://arxiv.org/abs/2401.04978)[^functional] ask what concepts it uses to get from input to output. We made the thing, and now we study it as if we’d found it in nature.

<p align="center"><img src="/images/what-is-science-for/features.jpg" width="760" alt="Eight computer-generated images: wave patterns, dog faces, a cottage, buildings, a bird and cell-like shapes"></p>
<p align="center"><em>What parts of an image-recognition network respond to. Each picture was generated to strongly activate one part of it. <a href="https://distill.pub/2017/feature-visualization/">Olah, Mordvintsev and Schubert, Distill, 2017</a>, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.</em></p>

## Finding, checking, understanding

You’ve probably heard rumors in the media about a proof for P vs NP. As I write this, it’s still an open question. It asks, roughly, whether every problem whose answers are easy to check is also easy to solve. Most researchers suspect not.

Neural networks live on the hard side of that line. Training even a tiny one [optimally can be NP-hard, as Blum and Rivest showed](https://proceedings.neurips.cc/paper/1988/hash/3def184ad8f4755ff269862ea77393dd-Abstract.html)[^blum]. In practice, we settle for good enough, and good enough changed the world. I think AI is now doing something similar for science: giving us workable answers to problems we may never solve exactly. It gets us the second purpose without fully satisfying the first.

Proofs add a twist. Finding one is hard. Checking one in Lean is mechanical. But neither is the same as understanding it. P vs NP has nothing to say about that third thing, and it may be the part that was ours all along.

## Math and science aren’t the same thing

So far I’ve been using a math story to talk about science, and they aren’t the same thing. Math is its own system, built on logic and language, and a proof can be settled within it. Science uses math but answers to the world.

Large language models show the gap nicely. Set the temperature to 0 and, on paper, the model always picks its most likely next token. Same model, same prompt, same output. In practice, researchers at Thinking Machines [ran one prompt 1,000 times and got 80 different answers](https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/).

The math wasn’t wrong. It just wasn’t quite what the hardware was running. Computers round their numbers, so adding them in a different order can give a slightly different result.[^float] That order can change with how many other people’s requests are processed in the same batch. A tiny difference flips one word, and the rest of the answer follows it.

No proof about the idealized model would have told you that. Someone had to notice the mismatch, reject the popular explanation, and find the real cause. Once they understood it, they could fix it: all 1,000 answers came out identical.

That’s science. There’s no Lean for a drug or a climate model, only evidence so far. In math, a result without understanding is still true. In science, understanding is part of how we know when to trust a result at all.

## Borrowed time

So if AI keeps giving us useful results that nobody understands, is that still science?

I think it is, but it’s on borrowed time. Jonathan Zittrain calls this [“intellectual debt”](https://www.cambridge.org/core/product/F5D4CF05857D072ABED383AE7A3222E4/core-reader): we take the answer now and owe the explanation later.[^zittrain]

Utility can run ahead of understanding for a while, sometimes a long while. But the world never hands us a finished proof, so understanding is how we know when a result will break, where else it applies, and which question to ask next. If nobody does that work, we can keep using what we have, but we lose the ability to steer. A tool that predicts well is enough until it fails, and then you want to know what’s really going on. The second purpose depends on the first more than it looks.

The obvious objection is that AI could do the understanding too. Maybe it can help. But if no human ends up understanding, the first purpose is gone, and we’re trusting the second to something we can’t question.

We were warned about this in 1983. In [“Ironies of Automation,”](https://gwern.net/doc/sociology/technology/1983-bainbridge.pdf) Lisanne Bainbridge pointed out that when we automate a process to remove the “unreliable” human, we leave that human with two jobs: the tasks nobody could automate, and catching the automation when it fails. Meanwhile, their skills fade from lack of practice. And if the machine decides faster and across more dimensions than they can, they can only judge whether its output looks acceptable. As she put it: “The human monitor has been given an impossible task.”[^bainbridge]

I think science is careening towards this point. Today’s scientists can push back because they learned to do the work without AI. The next generation may not get that chance. Say AI does figure out how to do science without us, and to correct its own errors the way humans have had to for our whole existence. Fine. But if we surrender our critical skills before that happens (if it ever does), we (and science) are truly f\*\*ked.

The Riemann story didn’t end with 17 million lines. Within weeks there was a much shorter rewrite of the code, and the mathematician William Banks had written [a paper explaining how the argument works](https://arxiv.org/pdf/2612.09198). The machine had already checked the proof. People still wanted to know why it was true. And that’s math, where a proof can be checked once and for all. In science, there’s always another experiment that could prove you wrong, so understanding matters even more.

That’s the intellectual debt being paid down. It’s also what’s happening with neural networks. People have tried to look inside them since the 1980s[^history], but they became useful much faster than they became understandable. Now a whole field is working to catch up.

Maybe that’s the role of scientists now. We may not always be the first to reach the answer, but we’re the ones who insist on knowing what it means.

## Sources

- [The Riemann Proof Atlas](https://arxiv.org/pdf/2612.08225), for the size of the original Lean release and the shorter rewrite
- [William D. Banks, The Alpöge-Claude proof of the Riemann hypothesis](https://arxiv.org/pdf/2612.09198)
- [Levent Alpöge’s original note](https://alpo.ge/remark.pdf)
- [Horace He and Thinking Machines, Defeating Nondeterminism in LLM Inference](https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/), September 2025

## Image credits

- Riemann’s 1859 paper: [Wikimedia Commons](https://www.wikipedia.org/wiki/File:Ueber_die_Anzahl_der_Primzahlen_unter_einer_gegebenen_Gr%C3%B6sse.pdf), public domain, cropped. Manuscript length from the [Clay Mathematics Institute](https://www.claymath.org/collections/riemanns-1859-manuscript/)
- Newcomen steam engine: [Wellcome Collection](https://wellcomecollection.org/works/gwv62367), Public Domain Mark, cropped
- Mark I Perceptron: [National Museum of the U.S. Navy, via Wikimedia Commons](https://commons.wikimedia.org/wiki/File:330-PSA-80-60_%28USN_710739%29_%2820897323365%29.jpg), public domain, cropped
- Feature visualizations: [Olah, Mordvintsev and Schubert, Feature Visualization](https://distill.pub/2017/feature-visualization/), Distill, 2017, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

[^neuralese]: The term goes back to [Andreas, Dragan and Klein, “Translating Neuralese” (2017)](https://aclanthology.org/P17-1022/), about the hard-to-read messages that AI agents learn to send each other. Today it usually means a model reasoning in streams of numbers instead of words. [Linch’s 2026 explainer on LessWrong](https://www.lesswrong.com/posts/RCYF2rW8wgusidZk7/what-is-neuralese-and-why-is-it-bad) covers that newer sense.

[^rsi]: AI that keeps building better versions of itself. A 2026 TechCrunch overview covers what people mean by it, and why it isn’t here yet.

[^realism]: See “Scientific Realism” in the Stanford Encyclopedia of Philosophy, which covers both sides.

[^preprint]: For how the debate plays out in decision science, see this preprint, which I contributed to: Palminteri et al., [“From theories to models to applications in decision science”](https://osf.io/preprints/psyarxiv/s594m_v2) (2026).

[^newcomen]: The first working Newcomen engine was built in 1712 at a coalworks in Tipton, England.

[^thermo]: Clausius set out the first modern theory of thermodynamics in 1850, building on Carnot’s study of steam engines. See Saslow, “A History of Thermodynamics: The Missing Manual” (2020).

[^aspirin]: Bayer registered the name Aspirin in 1899. In 1971, John Vane found that it works by blocking the production of prostaglandins, which cause pain and inflammation.

[^mcp]: McCulloch and Pitts, “A logical calculus of the ideas immanent in nervous activity” (1943).

[^uat]: The first versions covered networks with S-shaped (sigmoid) activations. Hornik, Stinchcombe and White soon extended the result to many other kinds.

[^mechinterp]: For an overview, see Bereska and Gavves, “Mechanistic Interpretability for AI Safety: A Review” (2024).

[^functional]: Wetzel, “Closed-Form Interpretation of Neural Network Classifiers with Symbolic Gradients,” draws this distinction between functional and mechanistic interpretation.

[^blum]: Blum and Rivest, “Training a 3-Node Neural Network is NP-Complete” (1988). Their proof is for a simple network whose units switch fully on or off.

[^float]: Computers store most decimals as rounded “floating-point” numbers. In standard double precision, (0.1 + 0.2) + 0.3 gives 0.6000000000000001, but 0.1 + (0.2 + 0.3) gives 0.6. Rounding alone doesn’t make the output vary, since the same sums in the same order always give the same answer. What varies is the batch size, which changes the order. See [He and Thinking Machines, “Defeating Nondeterminism in LLM Inference” (2025)](https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/).

[^zittrain]: Zittrain, “Intellectual Debt: With Great Power Comes Great Ignorance,” first published in 2019. He makes the case about machine learning, and also uses aspirin as an example.

[^bainbridge]: Bainbridge, “Ironies of Automation,” Automatica (1983). She was writing about industrial process control, and also noted that automated plants were relying on the skills of former manual operators, which later generations couldn’t be expected to have.

[^history]: For a short history, see Mueller et al., [“The Quest for the Right Mediator”](https://arxiv.org/abs/2408.01416) (2024). It starts with the 1986 backpropagation paper, whose authors examined what their own network had learned.
