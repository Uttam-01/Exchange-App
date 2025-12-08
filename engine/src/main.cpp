#include <iostream>
#include <thread>
#include <vector>
#include <netinet/in.h>
#include <unistd.h>
#include <unistd.h>
#include <cstring>
#include <sstream>
#include "OrderBook.hpp"

// Simple TCP Server to receive orders
// Helper to split string by delimiter
std::vector<std::string> split(const std::string& s, char delimiter) {
    std::vector<std::string> tokens;
    std::string token;
    std::istringstream tokenStream(s);
    while (std::getline(tokenStream, token, delimiter)) {
        tokens.push_back(token);
    }
    return tokens;
}

void startServer(OrderBook& orderBook) {
    int server_fd, new_socket;
    struct sockaddr_in address;
    int opt = 1;
    int addrlen = sizeof(address);

    if ((server_fd = socket(AF_INET, SOCK_STREAM, 0)) == 0) {
        perror("socket failed");
        exit(EXIT_FAILURE);
    }

    if (setsockopt(server_fd, SOL_SOCKET, SO_REUSEADDR | SO_REUSEPORT, &opt, sizeof(opt))) {
        perror("setsockopt");
        exit(EXIT_FAILURE);
    }
    address.sin_family = AF_INET;
    address.sin_addr.s_addr = INADDR_ANY;
    address.sin_port = htons(8080);

    if (bind(server_fd, (struct sockaddr *)&address, sizeof(address)) < 0) {
        perror("bind failed");
        exit(EXIT_FAILURE);
    }
    
    if (listen(server_fd, 3) < 0) {
        perror("listen");
        exit(EXIT_FAILURE);
    }

    std::cout << "Engine listening on port 8080" << std::endl;

    while (true) {
        if ((new_socket = accept(server_fd, (struct sockaddr *)&address, (socklen_t*)&addrlen)) < 0) {
            perror("accept");
            continue;
        }

        char buffer[1024] = {0};
        int valread = read(new_socket, buffer, 1024);
        std::string received(buffer);
        std::cout << "Received: " << received << std::endl;
        
        // Format: ORDER|id|symbol|side|qty|price
        auto parts = split(received, '|');
        
        if (parts.size() >= 6 && parts[0] == "ORDER") {
            try {
                long id = std::stol(parts[1]);
                std::string symbol = parts[2];
                int sideInt = std::stoi(parts[3]); // 0=BUY, 1=SELL
                double qty = std::stod(parts[4]);
                double price = std::stod(parts[5]);

                Side side = (sideInt == 0) ? Side::BUY : Side::SELL;

                auto order = std::make_shared<Order>(id, symbol, side, price, qty);
                auto trades = orderBook.addOrder(order);

                std::string response = "ORDER_ACCEPTED\n";
                for (const auto& trade : trades) {
                    // MATCH|makerId|takerId|qty|price
                    response += "MATCH|" + std::to_string(trade.makerOrderId) + "|" + 
                               std::to_string(trade.takerOrderId) + "|" + 
                               std::to_string(trade.quantity) + "|" + 
                               std::to_string(trade.price) + "\n";
                }
                send(new_socket, response.c_str(), response.length(), 0);
            } catch (const std::exception& e) {
                std::cerr << "Error parsing order: " << e.what() << std::endl;
                 send(new_socket, "ERROR", 5, 0);
            }
        } else {
             send(new_socket, "UNKNOWN_COMMAND", 15, 0);
        }

        close(new_socket);
    }
}

int main() {
    std::cout << "============================================" << std::endl;
    std::cout << "   Nexus Professional Exchange Engine v2.0  " << std::endl;
    std::cout << "   Mode: Price-Time Priority | CLOB         " << std::endl;
    std::cout << "============================================" << std::endl;
    OrderBook orderBook("AAPL");
    
    // Start server in main thread or separate thread
    startServer(orderBook);

    return 0;
}
