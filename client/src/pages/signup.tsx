import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Eye, EyeOff } from "lucide-react";
import { Link } from "wouter";

const signupSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phoneNumber: z.string().min(10, "Phone number must be at least 10 digits"),
  password: z.string()
    .min(8, "Password must be at least 8 characters")
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/, 
      "Password must contain uppercase, lowercase, number and special character"),
  agreeToTerms: z.boolean().refine(val => val === true, "You must agree to the terms and conditions")
});

type SignupForm = z.infer<typeof signupSchema>;

export default function Signup() {
  const [showPassword, setShowPassword] = useState(false);
  const [isTermsOpen, setIsTermsOpen] = useState(false);

  const form = useForm<SignupForm>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phoneNumber: "",
      password: "",
      agreeToTerms: false
    }
  });

  const onSubmit = (data: SignupForm) => {
    console.log("Signup data:", data);
    // Handle signup logic here
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center">
              <span className="text-2xl font-bold text-blue-600">Vision2Submit</span>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-4">
              <Link href="/investor-signup" className="text-slate-600 hover:text-blue-600 px-2 sm:px-3 py-2 text-xs sm:text-sm font-medium transition-colors">
                Become an Investor
              </Link>
              <span className="text-slate-400">|</span>
              <Link href="/login" className="text-slate-600 hover:text-blue-600 px-2 sm:px-3 py-2 text-xs sm:text-sm font-medium transition-colors">
                Login
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Signup Form */}
      <div className="flex items-center justify-center min-h-[calc(100vh-4rem)] px-4 py-6 sm:py-8">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-6 sm:p-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-slate-800 mb-2">Create Account</h2>
              <p className="text-slate-600">Join Vision2Submit and turn your ideas into reality</p>
            </div>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="fullName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-slate-700">Full Name</FormLabel>
                      <FormControl>
                        <Input 
                          {...field} 
                          placeholder="Enter your full name"
                          className="bg-white border-slate-300 text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:ring-blue-500"
                        />
                      </FormControl>
                      <FormMessage className="text-red-600" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-slate-700">Email</FormLabel>
                      <FormControl>
                        <Input 
                          {...field} 
                          type="email"
                          placeholder="Enter your email"
                          className="bg-white border-slate-300 text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:ring-blue-500"
                        />
                      </FormControl>
                      <FormMessage className="text-red-600" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="phoneNumber"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-slate-700">Phone Number</FormLabel>
                      <FormControl>
                        <Input 
                          {...field} 
                          placeholder="Enter your phone number"
                          className="bg-white border-slate-300 text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:ring-blue-500"
                        />
                      </FormControl>
                      <FormMessage className="text-red-600" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-slate-700">Password</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Input 
                            {...field} 
                            type={showPassword ? "text" : "password"}
                            placeholder="Create a strong password"
                            className="bg-white border-slate-300 text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:ring-blue-500 pr-10"
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600"
                          >
                            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                          </button>
                        </div>
                      </FormControl>
                      <FormMessage className="text-red-600" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="agreeToTerms"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                      <FormControl>
                        <Checkbox
                          checked={field.value}
                          onCheckedChange={field.onChange}
                          className="border-slate-300 data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600"
                        />
                      </FormControl>
                      <div className="space-y-1 leading-none">
                        <FormLabel className="text-slate-700 text-sm">
                          I agree to the{" "}
                          <Dialog open={isTermsOpen} onOpenChange={setIsTermsOpen}>
                            <DialogTrigger asChild>
                              <button
                                type="button"
                                className="text-blue-600 hover:text-blue-700 underline"
                              >
                                Terms & Conditions
                              </button>
                            </DialogTrigger>
                            <DialogContent className="bg-white max-w-2xl max-h-[80vh] overflow-y-auto">
                              <DialogHeader>
                                <DialogTitle>Terms & Conditions</DialogTitle>
                                <DialogDescription className="text-left space-y-4 mt-4">
                                  <h3 className="font-semibold text-lg">Vision2Submit Platform Agreement</h3>
                                  
                                  <div className="space-y-3">
                                    <p><strong>1. Platform Usage</strong></p>
                                    <p>Vision2Submit is a platform that connects entrepreneurs with investors. By creating an account, you agree to use our services in accordance with these terms.</p>
                                    
                                    <p><strong>2. User Account (Entrepreneur)</strong></p>
                                    <p>As an entrepreneur, you can submit unlimited projects for free. There are no upfront charges for using our platform.</p>
                                    
                                    <p><strong>3. Funding Success Fee</strong></p>
                                    <p className="bg-yellow-50 p-3 rounded border-l-4 border-yellow-400">
                                      <strong>Important:</strong> When your project receives funding through our platform, Vision2Submit will charge a <strong>1% fee of the total funded amount</strong>. This fee is only applied upon successful funding completion.
                                    </p>
                                    
                                    <p><strong>4. No Hidden Charges</strong></p>
                                    <p>We do not charge users any subscription fees, listing fees, or upfront costs. The only charge is the 1% success fee mentioned above.</p>
                                    
                                    <p><strong>5. Project Submission</strong></p>
                                    <p>You are responsible for providing accurate and truthful information about your projects. All submissions are subject to review and approval.</p>
                                    
                                    <p><strong>6. Privacy & Data</strong></p>
                                    <p>We protect your personal information and project data in accordance with our privacy policy.</p>
                                    
                                    <p><strong>7. Platform Availability</strong></p>
                                    <p>While we strive to maintain 100% uptime, we cannot guarantee uninterrupted service and are not liable for temporary outages.</p>
                                  </div>
                                </DialogDescription>
                              </DialogHeader>
                            </DialogContent>
                          </Dialog>
                        </FormLabel>
                        <FormMessage className="text-red-600" />
                      </div>
                    </FormItem>
                  )}
                />

                <Button 
                  type="submit" 
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition-all duration-200"
                  disabled={form.formState.isSubmitting}
                >
                  {form.formState.isSubmitting ? "Creating Account..." : "Signup"}
                </Button>
              </form>
            </Form>

            <div className="mt-6 text-center">
              <p className="text-slate-600">
                Already have an account?{" "}
                <Link href="/login" className="text-blue-600 hover:text-blue-700 font-semibold">
                  Login here
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}