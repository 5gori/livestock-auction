# Price range helper (Python)
def kes_to_usd(kes, rate=129):
    return round(kes / rate, 2)

print(kes_to_usd(15000))
