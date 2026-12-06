import { RiAddCircleLine, RiIndeterminateCircleLine } from "react-icons/ri";

// Answers use the design's generic copy for this popup
// (another version of the copy mentions an unrelated product).
const faqs = [
  {
    question: "API key not working?",
    answer: [
      "Ensure the API key is correctly copied and pasted without any extra spaces.",
      "Check that the API key has not expired or been revoked.",
      "Verify that you have the correct permissions and quota for the API usage.",
      "If issues persist, consult the OpenAI API documentation or contact OpenAI support.",
    ],
  },
  {
    question: "How is the API key handled?",
    answer: [
      "The API key is stored locally in your browser and is only ever sent to OpenAI.",
      "It is used solely to authenticate your requests to the OpenAI API, ensuring secure and authorized access.",
    ],
  },
  {
    question: "Do I need ChatGPT Plus to get an API key?",
    answer: [
      "No, you do not need a ChatGPT Plus subscription to use the OpenAI API key.",
      "The API key is available for use with any OpenAI account, regardless of the subscription tier.",
    ],
  },
  {
    question: "Do I need to pay for an API key from Open AI?",
    answer: [
      "Yes, using the OpenAI API typically involves usage-based billing.",
      "You will be billed based on the number of requests and the computational resources used, according to OpenAI's pricing plan.",
    ],
  },
  {
    question: "License key vs. API key",
    answer: [
      "An API key is used to authenticate and authorize access to the OpenAI API, allowing you to make API requests.",
      "A license key generally refers to a product license for software usage, which may or may not include API access.",
      "For OpenAI services, the API key is the primary means of accessing and utilizing their API features.",
    ],
  },
];

export function ApiKeyFaq() {
  return (
    <section aria-labelledby="api-key-faq" className="flex flex-col gap-6">
      <h3 id="api-key-faq" className="text-xl font-semibold text-neutral-900">
        FAQs
      </h3>
      <div className="flex flex-col divide-y divide-neutral-300">
        {faqs.map(({ question, answer }) => (
          <details key={question} className="group py-6 first:pt-0 last:pb-0">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-4 rounded-lg text-lg font-medium text-neutral-900 focus-visible:focus-ring [&::-webkit-details-marker]:hidden">
              {question}
              <RiAddCircleLine
                className="size-6 shrink-0 text-neutral-400 group-open:hidden"
                aria-hidden
              />
              <RiIndeterminateCircleLine
                className="hidden size-6 shrink-0 text-neutral-400 group-open:block"
                aria-hidden
              />
            </summary>
            <div className="mt-2 flex flex-col gap-2 pr-10 text-base text-neutral-600">
              {answer.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
