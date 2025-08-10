import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useState } from "react"
import { Eye, EyeOff } from "lucide-react"

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const [showPassword, setShowPassword] = useState(false)

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="overflow-hidden p-0 bg-white text-black shadow-md">
        <CardContent className="grid p-0 md:grid-cols-2">
          <form className="p-6 md:p-8">
            <div className="flex flex-col gap-6">
              {/* Judul + Gambar */}
              <div className="flex flex-col items-center text-center mb-3">
                <h1
                  className="text-4xl font-[Poppins] font-bold"
                  style={{ color: "black" }}
                >
                  Log In
                </h1>
                <img
                  src="/image/talentgo_icon.png"
                  alt="Welcome Icon"
                  className="w-65 h-15 mt-2 mb-5"
                />
                <p className="text-gray-600 text-balance">
                  Masuk ke TalentGO Portal
                </p>
              </div>

              {/* Email */}
              <div className="grid gap-3">
                <Label htmlFor="email" className="text-black">
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="user@example.com"
                  required
                  className="bg-white text-black border border-gray-300"
                />
              </div>

              {/* Password */}
              <div className="grid gap-3">
                <Label htmlFor="password" className="text-black">
                  Password
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    required
                    className="bg-white text-black border border-gray-300 pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-3 flex items-center text-gray-500 hover:text-gray-700"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {/* Remember me + Lupa Password dalam 1 baris */}
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input
                    id="remember"
                    type="checkbox"
                    className="w-4 h-4 accent-black border-gray-300 rounded focus:ring-black"
                  />
                  <Label
                    htmlFor="remember"
                    className="ml-2 text-sm text-gray-700"
                  >
                    Remember me
                  </Label>
                </div>
                <a
                  href="#"
                  className="text-sm text-blue-400 hover:underline"
                >
                  Lupa Password?
                </a>
              </div>

              {/* Tombol login */}
              <Button
                type="submit"
                className="w-full bg-blue-400 text-white hover:bg-blue-500"
              >
                Login
              </Button>

              {/* Link daftar */}
              <div className="text-center text-sm text-black">
                Belum punya akun?{" "}
                <a
                  href="#"
                  className="text-blue-400 underline underline-offset-4"
                >
                  Daftar Disini
                </a>
              </div>
            </div>
          </form>

          {/* Gambar sisi kanan */}
          <div className="relative hidden md:block">
            <img
              src="/image/login_image.png"
              alt="Image"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
