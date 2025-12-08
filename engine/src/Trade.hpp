#pragma once

#include <string>

#include <cstdint>

struct Trade {
    uint64_t makerOrderId;
    uint64_t takerOrderId;
    double price;
    double quantity;
};
