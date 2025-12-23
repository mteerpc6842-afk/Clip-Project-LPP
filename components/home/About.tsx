import Link from "next/link";

const AboutSection = () => {
  return (
    <section className="w-full bg-white py-20 px-6 md:px-12" id="about">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-16 text-center">
          <h2 className="text-4xl font-semibold text-gray-900">
            About <span className="text-gray-700">Clip</span>
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
            Clip is a simple and reliable system designed to store and manage
            records of the latest purchases made by your organization.
            It helps teams keep purchase data organized, searchable, and
            accessible—all in one place.
          </p>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
          {/* Insert Records */}
          <div className="rounded-2xl border border-gray-100 bg-gray-50 p-8 shadow-sm">
            <h3 className="text-2xl font-medium text-gray-900">
              Insert Records
            </h3>
            <p className="mt-3 text-gray-600">
              Add purchase records effortlessly using one of the two flexible
              methods provided by Clip.
            </p>

            <ul className="mt-6 space-y-4 text-gray-600">
              <li className="flex gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-gray-400" />
                <span>
                  <strong className="text-gray-800">Manual Entry:</strong>{" "}
                  Use the website interface to enter purchase details directly,
                  making it ideal for quick updates and small records.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-gray-400" />
                <span>
                  <strong className="text-gray-800">Document Upload:</strong>{" "}
                  Upload two specific files:
                  <ul className="mt-2 ml-5 list-disc space-y-1">
                    <li>
                      An Excel sheet containing project-related purchase data
                    </li>
                    <li>
                      A Word document describing details of each purchased
                      product
                    </li>
                  </ul>
                </span>
              </li>
            </ul>

            <div className="mt-6">
              <Link
                href="#insert-records"
                className="text-sm font-medium text-gray-700 underline underline-offset-4 hover:text-gray-900"
              >
                Go to Insert Records →
              </Link>
            </div>
          </div>

          {/* Search Records */}
          <div className="rounded-2xl border border-gray-100 bg-gray-50 p-8 shadow-sm">
            <h3 className="text-2xl font-medium text-gray-900">
              Search Records
            </h3>
            <p className="mt-3 text-gray-600">
              Quickly find purchase records using powerful and flexible search
              options.
            </p>

            <ul className="mt-6 space-y-4 text-gray-600">
              <li className="flex gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-gray-400" />
                <span>Search by project name</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-gray-400" />
                <span>Search by item or product name</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-gray-400" />
                <span>Filter records by purchase date</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-gray-400" />
                <span>Use additional filters for precise results</span>
              </li>
            </ul>

            <div className="mt-6">
              <Link
                href="#search-records"
                className="text-sm font-medium text-gray-700 underline underline-offset-4 hover:text-gray-900"
              >
                Go to Search →
              </Link>
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-20 text-center">
          <p className="text-gray-500 max-w-2xl mx-auto">
            Clip is built with simplicity and clarity in mind—helping
            organizations track purchases without complexity, while keeping the
            interface calm, elegant, and easy on the eyes.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
