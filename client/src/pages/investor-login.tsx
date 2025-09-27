import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Eye, EyeOff, Shield } from "lucide-react";
import { Link } from "wouter";

const investorLoginSchema = z.object({
  identifier: z.string().min(1, "Please enter your full name, email, or phone number"),
  password: z.string().min(1, "Password is required")
});

type InvestorLoginForm = z.infer<typeof investorLoginSchema>;

export default function InvestorLogin() {
  const [showPassword, setShowPassword] = useState(false);

  const form = useForm<InvestorLoginForm>({
    resolver: zodResolver(investorLoginSchema),
    defaultValues: {
      identifier: "",
      password: ""
    }
  });

  const onSubmit = (data: InvestorLoginForm) => {
    console.log("Investor login data:", data);
    // Handle investor login logic here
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
            <div className="flex items-center space-x-4">
              <Link href="/investor-login" className="text-slate-600 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors">
                Investor Login
              </Link>
              <span className="text-slate-400">|</span>
              <Link href="/login" className="text-slate-600 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors">
                Login
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Investor Login Form */}
      <div className="flex items-center justify-center min-h-[calc(100vh-4rem)] px-4 py-6 sm:py-8">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-6 sm:p-8">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                <Shield className="w-8 h-8 text-blue-600" />
              </div>
              <h2 className="text-3xl font-bold text-slate-800 mb-2">Investor Portal</h2>
              <p className="text-slate-600">Access exclusive investment opportunities</p>
              <div className="mt-3 inline-block bg-blue-100 text-blue-600 text-sm px-3 py-1 rounded-full">
                ₹1,000 One-time Access Fee
              </div>
            </div>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="identifier"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-slate-700">Full Name / Email / Phone Number</FormLabel>
                      <FormControl>
                        <Input 
                          {...field} 
                          placeholder="Enter your credentials"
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
                            placeholder="Enter your password"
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

                <Button 
                  type="submit" 
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition-all duration-200"
                  disabled={form.formState.isSubmitting}
                >
                  {form.formState.isSubmitting ? "Accessing Portal..." : "Access Investor Portal"}
                </Button>
              </form>
            </Form>

            <div className="mt-6 text-center">
              <p className="text-slate-600 text-sm">
                New investor?{" "}
                <Link href="/investor-signup" className="text-blue-600 hover:text-blue-700 font-semibold">
                  Register as Investor
                </Link>
              </p>
              <p className="text-slate-500 text-xs mt-2">
                Access fee: ₹1,000 (one-time payment)
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}