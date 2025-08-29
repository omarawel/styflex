import Link from "next/link";
import Image from "next/image";
import { Github, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h2 className="text-2xl font-bold mb-4 font-headline">StyFlex</h2>
            <p className="text-gray-400">
              Flexible Beauty-Abos in Düsseldorf.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4">Unternehmen</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-white">Über uns</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white">Karriere</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white">Blog</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4">Rechtliches</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-white">Datenschutz</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white">AGB</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white">Impressum</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4">Folge uns</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white">
                <Github className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                <Twitter className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
