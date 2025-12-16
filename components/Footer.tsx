import { TrendingUp } from "lucide-react";
import Link from 'next/link';

export const Footer = () => {
    return(
        <div className="bg-black text-white">
            <div className="mx-auto max-w-7xl py-10">
                <div className="flex items-center space-x-3 mb-8">
                    <div className="w-10 aspect-square w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                        <TrendingUp color='white'/>
                    </div>
                    <Link href="/" className="text-xl font-bold">
                        {" "}Foresight Finance
                    </Link>
                </div>
                <div className="grid md:grid-cols-3 gap-4">
                    <div>
                        <div className="mb-2">Product</div>
                        <ul className="text-sm space-y-2 text-gray-500">
                            <li>Features</li>
                            <li>Pricing</li>
                            <li>Security</li>
                            <li>Roadmap</li>
                        </ul>
                    </div>
                    <div>
                        <div className="mb-2">Company</div>
                        <ul className="text-sm space-y-2 text-gray-500">
                            <li>About</li>
                            <li>Blog</li>
                            <li>Careers</li>
                            <li>Contact</li>
                       </ul>
                    </div>
                    <div>
                        <div className="mb-2">Legal</div>
                        <ul className="text-sm text-gray-500 space-y-2">
                            <li>Privacy Policy</li>
                            <li>Terms of Service</li>
                            <li>Cookie Policy</li>
                       </ul>
                    </div>
                </div>
                <hr className="my-10 text-gray-700"></hr>
                <div className="text-sm text-gray-700 text-center">
                    &copy; 2025 Foresight Finance. All Rights Reserved.
                </div>
            </div>
        </div>
    )
}

