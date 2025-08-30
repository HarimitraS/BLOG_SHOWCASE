import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { getBlogPostById } from '../data/blogData';

const Details = () => {
  const { id } = useParams();
  const post = getBlogPostById(id);

  if (!post) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          Blog Post Not Found
        </h2>
        <p className="text-gray-600 mb-6">
          The blog post you're looking for doesn't exist.
        </p>
        <Link
          to="/"
          className="inline-block bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700 transition-colors duration-200"
        >
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <Link
          to="/"
          className="inline-block bg-gray-200 text-gray-800 px-4 py-2 rounded hover:bg-gray-300 transition-colors duration-200"
        >
          ← Back to Home
        </Link>
      </div>

      <article className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="h-64 bg-gray-200">
          <img
            src={post.image || '/images/placeholder.jpg'}
            alt={post.title}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-8">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm text-gray-500">{post.date}</span>
            <span className="text-sm text-gray-500">by {post.author}</span>
          </div>

          <h1 className="text-3xl font-bold text-gray-800 mb-4">
            {post.title}
          </h1>

          <div className="flex flex-wrap gap-2 mb-6">
            {post.tags.map((tag, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 leading-relaxed mb-6">
              {post.excerpt}
            </p>
            <div className="text-gray-700 leading-relaxed whitespace-pre-line">
              {post.content}
            </div>
          </div>
        </div>
      </article>
    </div>
  );
};

export default Details;
