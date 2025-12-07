#pragma once

#include <string>
#include <cstdint>

enum class OrderType {
    LIMIT,
    MARKET
};

enum class Side {
    BUY,
    SELL
};

struct Order {
    uint64_t id;
    uint64_t userId;
    std::string symbol;
    double price;
    double quantity;
    Side side;
    OrderType type;
    uint64_t timestamp;

    bool operator>(const Order& other) const {
        return price > other.price;
    }

    bool operator<(const Order& other) const {
        return price < other.price;
    }
};
