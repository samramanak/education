import React from "react";
import Image from "next/image";

const Education: React.FC = () => {
  return (
    <main className="min-h-screen bg-blue-50 p-8">
      <h1 className="text-4xl font-bold text-center text-blue-700 mb-8">
        Education & Learning
      </h1>

      <p className="text-center text-gray-700 mb-10">
        Education is the most powerful tool to change the world. Learn new skills, 
        explore knowledge, and keep growing every day!
      </p>

      {/* Grid for images */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white shadow-lg rounded-xl overflow-hidden">
          <Image
            src="/e1.jpg"
            alt="Books"
            width={400}
            height={250}
            className="w-full h-60 object-cover"
          />
          <h2 className="p-4 text-lg font-semibold text-blue-600">
            Read More Books
          </h2>
        </div>

        <div className="bg-white shadow-lg rounded-xl overflow-hidden">
          <Image
            src="/e2.jpg"
            alt="Online Learning"
            width={400}
            height={250}
            className="w-full h-60 object-cover"
          />
          <h2 className="p-4 text-lg font-semibold text-blue-600">
            Learn Online
          </h2>
        </div>

        <div className="bg-white shadow-lg rounded-xl overflow-hidden">
          <Image
            src="/e3.jpg"
            alt="Classroom"
            width={400}
            height={250}
            className="w-full h-60 object-cover"
          />
          <h2 className="p-4 text-lg font-semibold text-blue-600">
            Classroom Learning
          </h2>
        </div>

        <div className="bg-white shadow-lg rounded-xl overflow-hidden">
          <Image
            src="/e4.jpg"
            alt="Graduation"
            width={400}
            height={250}
            className="w-full h-60 object-cover"
          />
          <h2 className="p-4 text-lg font-semibold text-blue-600">
            Celebrate Success
          </h2>
        </div>

        <div className="bg-white shadow-lg rounded-xl overflow-hidden">
          <Image
            src="/e5.jpg"
            alt="Innovation"
            width={400}
            height={250}
            className="w-full h-60 object-cover"
          />
          <h2 className="p-4 text-lg font-semibold text-blue-600">
            Innovate & Create
          </h2>
        </div>
      </div>
    </main>
  );
};

export default Education;
